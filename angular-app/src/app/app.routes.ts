import { Routes } from '@angular/router'
import { CalendarPage } from './pages/calendar/calendar'
import { AddPage } from './pages/add/add'
import { DayPage } from './pages/day/day'
import { EventDetailsPage } from './pages/event-details/event-details'

export const routes: Routes = [
  { path: '', redirectTo: 'calendar', pathMatch: 'full' },
  { path: 'calendar', component: CalendarPage },
  { path: 'calendar/add', component: AddPage },
  { path: 'calendar/day/:date', component: DayPage },
  { path: 'calendar/event/:id', component: EventDetailsPage },
]
