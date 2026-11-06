import { Routes } from '@angular/router'
import { CalendarPage } from './pages/calendar/calendar'

export const routes: Routes = [
  { path: '', redirectTo: 'calendar', pathMatch: 'full' },
  { path: 'calendar', component: CalendarPage },
]
