import { Injectable } from '@angular/core'
import { HttpClient } from '@angular/common/http'
import { Observable, catchError, map, retry, timeout } from 'rxjs'
import { CalendarItem, EventItem } from '../models/event.model'

interface ApiResponse {
  events: any[]
}

@Injectable({ providedIn: 'root' })
export class EventService {
  private readonly apiUrl = 'https://demo.theeventscalendar.com/wp-json/tribe/events/v1/events'
  private calendar: CalendarItem[] = []
  usedBackup = false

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
    this.usedBackup = false

    return this.http.get<ApiResponse>(`${this.apiUrl}?per_page=24`).pipe(
      timeout(8000),
      retry({ count: 1, delay: 1000 }),
      map((data) => data.events.map((item) => this.toEvent(item))),
      catchError(() => {
        this.usedBackup = true
        return this.http
          .get<ApiResponse>('/events.json')
          .pipe(map((data) => data.events.map((item) => this.toEvent(item))))
      }),
    )
  }

  private toEvent(item: any): EventItem {
    return {
      id: String(item.id),
      name: this.decodeEntities(item.title),
      date: item.start_date.slice(0, 10),
      time: item.start_date.slice(11, 16),
      place: this.decodeEntities(
        [item.venue?.venue, item.venue?.address, item.venue?.city]
          .filter(Boolean)
          .join(', '),
      ),
      category: this.decodeEntities(item.categories?.[0]?.name || 'Другое'),
      description: this.stripHtml(item.description) || 'Описание не указано',
      image: item.image?.url || '',
    }
  }

  private stripHtml(html = ''): string {
    return this.decodeEntities(html.replace(/<[^>]+>/g, ' '))
      .replace(/\s+/g, ' ')
      .trim()
  }

  private decodeEntities(text = ''): string {
    const entities: Record<string, string> = {
      amp: '&',
      quot: '"',
      apos: "'",
      nbsp: ' ',
      ndash: '–',
      mdash: '—',
      laquo: '«',
      raquo: '»',
      hellip: '…',
      rsquo: '’',
      lsquo: '‘',
      ldquo: '“',
      rdquo: '”',
    }

    return text
      .replace(/&#(\d+);/g, (_: string, code: string) =>
        String.fromCharCode(Number(code)),
      )
      .replace(/&#x([0-9a-f]+);/gi, (_: string, code: string) =>
        String.fromCharCode(parseInt(code, 16)),
      )
      .replace(
        /&([a-z]+);/gi,
        (match: string, name: string) => entities[name.toLowerCase()] || match,
      )
  }
}
