import { Component, OnInit, signal } from '@angular/core'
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
  events = signal<EventItem[]>([])
  selectedId = ''
  loading = signal(true)
  error = signal('')
  usingBackup = signal(false)
  message = ''

  constructor(
    private eventService: EventService,
    private router: Router,
  ) {}

  ngOnInit() {
    this.eventService.loadCatalog().subscribe({
      next: (events) => {
        this.events.set(events)
        this.usingBackup.set(this.eventService.usedBackup)
        this.loading.set(false)
      },
      error: () => {
        this.error.set('Ошибка при загрузке данных')
        this.loading.set(false)
      },
    })
  }

  addEvent() {
    const event = this.events().find((item) => item.id === this.selectedId)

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
