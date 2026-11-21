import { Component, OnInit } from '@angular/core'
import { ActivatedRoute, RouterLink } from '@angular/router'
import { CalendarItemComponent } from '../../components/calendar-item/calendar-item'
import { EventService } from '../../services/event.service'

@Component({
  selector: 'app-day',
  imports: [CalendarItemComponent, RouterLink],
  templateUrl: './day.html',
  styleUrl: './day.css',
})
export class DayPage implements OnInit {
  date = ''

  constructor(
    private route: ActivatedRoute,
    private eventService: EventService,
  ) {}

  ngOnInit() {
    this.route.paramMap.subscribe((params) => {
      this.date = params.get('date') || ''
    })
  }

  get items() {
    return this.eventService.getCalendar().filter((item) => item.date === this.date)
  }

  toggle(id: string) {
    this.eventService.toggleVisited(id)
  }

  remove(id: string) {
    this.eventService.removeFromCalendar(id)
  }
}
