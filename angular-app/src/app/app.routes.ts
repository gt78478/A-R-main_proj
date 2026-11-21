import { Routes } from '@angular/router'
import { CalendarPage } from './pages/calendar/calendar'
import { AddPage } from './pages/add/add'
import { DayPage } from './pages/day/day'

export const routes: Routes = [
  { path: '', redirectTo: 'calendar', pathMatch: 'full' },
  { path: 'calendar', component: CalendarPage },
  { path: 'calendar/add', component: AddPage },
  { path: 'calendar/day/:date', component: DayPage },
]
