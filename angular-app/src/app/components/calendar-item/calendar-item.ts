import { Component, EventEmitter, Input, Output } from '@angular/core'
import { RouterLink } from '@angular/router'
import { CalendarItem } from '../../models/event.model'

@Component({
  selector: 'app-calendar-item',
  imports: [RouterLink],
  templateUrl: './calendar-item.html',
  styleUrl: './calendar-item.css',
})
export class CalendarItemComponent {
  @Input({ required: true }) item!: CalendarItem
  @Output() remove = new EventEmitter<string>()
  @Output() toggle = new EventEmitter<string>()
}
