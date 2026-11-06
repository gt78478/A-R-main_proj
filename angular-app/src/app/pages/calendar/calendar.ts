import { Component } from '@angular/core'
import { EventService } from '../../services/event.service'

@Component({
  selector: 'app-calendar',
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
}
