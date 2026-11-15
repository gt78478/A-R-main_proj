import { Component, OnInit } from '@angular/core'
import { FormsModule } from '@angular/forms'
import { Router, RouterLink } from '@angular/router'
import { EventItem } from '../../models/event.model'
import { EventService } from '../../services/event.service'

@Component({
  selector: 'app-add',
  imports: [FormsModule, RouterLink],
  templateUrl: './add.html',
  styleUrl: './add.css',
})
export class AddPage implements OnInit {
  events: EventItem[] = []
  selectedId = ''
  loading = true
  error = ''
  message = ''

  constructor(
    private eventService: EventService,
    private router: Router,
  ) {}

  ngOnInit() {
    this.eventService.loadCatalog().subscribe({
      next: (events) => {
        this.events = events
        this.loading = false
      },
      error: () => {
        this.error = 'Ошибка при загрузке данных'
        this.loading = false
      },
    })
  }

  addEvent() {
    const event = this.events.find((item) => item.id === this.selectedId)

    if (!event) {
      return
    }

    if (!this.eventService.addToCalendar(event)) {
      this.message = 'Это мероприятие уже есть в календаре'
      return
    }

    this.router.navigate(['/calendar'])
  }
}
