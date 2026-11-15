import { Routes } from '@angular/router'
import { CalendarPage } from './pages/calendar/calendar'
import { AddPage } from './pages/add/add'

export const routes: Routes = [
  { path: '', redirectTo: 'calendar', pathMatch: 'full' },
  { path: 'calendar', component: CalendarPage },
  { path: 'calendar/add', component: AddPage },
]
