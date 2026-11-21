import { Component } from '@angular/core'
import { FormsModule } from '@angular/forms'
import { RouterLink } from '@angular/router'
import { CalendarItemComponent } from '../../components/calendar-item/calendar-item'
import { EventService } from '../../services/event.service'

@Component({
  selector: 'app-calendar',
  imports: [CalendarItemComponent, FormsModule, RouterLink],
  templateUrl: './calendar.html',
  styleUrl: './calendar.css',
})
export class CalendarPage {
  filterDate = ''
  filterStatus = 'all'

  constructor(private eventService: EventService) {}

  get items() {
    return this.eventService.getCalendar()
  }

  get plannedCount() {
    return this.items.filter((item) => item.status === 'planned').length
  }

  get dates() {
    return [...new Set(this.items.map((item) => item.date))]
  }

  get filteredItems() {
    return this.items.filter((item) => {
      const matchesDate = this.filterDate === '' || item.date === this.filterDate
      const matchesStatus =
        this.filterStatus === 'all' || item.status === this.filterStatus

      return matchesDate && matchesStatus
    })
  }

  toggle(id: string) {
    this.eventService.toggleVisited(id)
  }

  remove(id: string) {
    this.eventService.removeFromCalendar(id)
  }
}
