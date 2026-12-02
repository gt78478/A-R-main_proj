import { Component, OnInit } from '@angular/core'
import { ActivatedRoute, Router, RouterLink } from '@angular/router'
import { EventService } from '../../services/event.service'

@Component({
  selector: 'app-event-details',
  imports: [RouterLink],
  templateUrl: './event-details.html',
  styleUrl: './event-details.css',
})
export class EventDetailsPage implements OnInit {
  id = ''

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private eventService: EventService,
  ) {}

  ngOnInit() {
    this.route.paramMap.subscribe((params) => {
      this.id = params.get('id') || ''
    })
  }

  get item() {
    return this.eventService.getCalendarItem(this.id)
  }

  get reactUrl() {
    return `http://localhost:5173/events/${this.id}`
  }

  toggle() {
    this.eventService.toggleVisited(this.id)
  }

  remove() {
    this.eventService.removeFromCalendar(this.id)
    this.router.navigate(['/calendar'])
  }
}
