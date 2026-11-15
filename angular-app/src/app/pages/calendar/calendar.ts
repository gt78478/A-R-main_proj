import { Component } from '@angular/core'
import { RouterLink } from '@angular/router'
import { CalendarItemComponent } from '../../components/calendar-item/calendar-item'
import { EventService } from '../../services/event.service'

@Component({
  selector: 'app-calendar',
  imports: [CalendarItemComponent, RouterLink],
  templateUrl: './calendar.html',
  styleUrl: './calendar.css',
})
export class CalendarPage {
  constructor(private eventService: EventService) {}

  get items() {
    return this.eventService.getCalendar()
  }

  get plannedCount() {
    return this.items.filter((item) => item.status === 'planned').length
  }

  remove(id: string) {
    this.eventService.removeFromCalendar(id)
  }
}
