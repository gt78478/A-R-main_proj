export interface EventItem {
  id: string
  name: string
  date: string
  time: string
  place: string
  category: string
  description: string
  image: string
}

export interface CalendarItem extends EventItem {
  status: 'planned' | 'visited'
}
