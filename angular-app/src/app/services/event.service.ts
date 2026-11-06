import { Injectable } from '@angular/core'
import { HttpClient } from '@angular/common/http'
import { Observable, map } from 'rxjs'
import { CalendarItem, EventItem } from '../models/event.model'

interface ApiResponse {
  events: any[]
}

@Injectable({ providedIn: 'root' })
export class EventService {
  private readonly apiUrl = 'https://demo.theeventscalendar.com/wp-json/tribe/events/v1/events'
  private calendar: CalendarItem[] = []

  constructor(private http: HttpClient) {}

  getCalendar(): CalendarItem[] {
    return this.calendar
  }

  getCalendarItem(id: string): CalendarItem | undefined {
    return this.calendar.find((item) => item.id === id)
  }

  addToCalendar(event: EventItem): boolean {
    if (this.calendar.some((item) => item.id === event.id)) {
      return false
    }

    this.calendar = [...this.calendar, { ...event, status: 'planned' }]
    return true
  }

  removeFromCalendar(id: string): void {
    this.calendar = this.calendar.filter((item) => item.id !== id)
  }

  toggleVisited(id: string): void {
    this.calendar = this.calendar.map((item) => {
      if (item.id !== id) {
        return item
      }

      const status: 'planned' | 'visited' =
        item.status === 'planned' ? 'visited' : 'planned'
      return { ...item, status }
    })
  }

  loadCatalog(): Observable<EventItem[]> {
    return this.http
      .get<ApiResponse>(`${this.apiUrl}?per_page=24`)
      .pipe(map((data) => data.events.map((item) => this.toEvent(item))))
  }

  private toEvent(item: any): EventItem {
    return {
      id: String(item.id),
      name: item.title,
      date: item.start_date.slice(0, 10),
      time: item.start_date.slice(11, 16),
      place: [item.venue?.venue, item.venue?.address, item.venue?.city]
        .filter(Boolean)
        .join(', '),
      category: item.categories?.[0]?.name || 'Другое',
      description: this.stripHtml(item.description) || 'Описание не указано',
      image: item.image?.url || '',
    }
  }

  private stripHtml(html = ''): string {
    return html
      .replace(/<[^>]+>/g, ' ')
      .replace(/&nbsp;/g, ' ')
      .replace(/&amp;/g, '&')
      .replace(/&quot;/g, '"')
      .replace(/&#\d+;/g, '')
      .replace(/\s+/g, ' ')
      .trim()
  }
}
