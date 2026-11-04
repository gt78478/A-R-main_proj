const API_URL = 'https://demo.theeventscalendar.com/wp-json/tribe/events/v1/events'

function stripHtml(html = '') {
  return html
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#\d+;/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

function toEvent(item) {
  return {
    id: String(item.id),
    name: item.title,
    date: item.start_date.slice(0, 10),
    time: item.start_date.slice(11, 16),
    place: [item.venue?.venue, item.venue?.address, item.venue?.city]
      .filter(Boolean)
      .join(', '),
    category: item.categories?.[0]?.name || 'Другое',
    description: stripHtml(item.description) || 'Описание не указано',
    image: item.image?.url || '',
  }
}

export async function fetchEvents() {
  const response = await fetch(`${API_URL}?per_page=24`)

  if (!response.ok) {
    throw new Error('Не удалось загрузить мероприятия')
  }

  const data = await response.json()
  return data.events.map(toEvent)
}

export async function fetchEventById(id) {
  const response = await fetch(`${API_URL}/${id}`)

  if (response.status === 404) {
    return null
  }

  if (!response.ok) {
    throw new Error('Не удалось загрузить мероприятие')
  }

  return toEvent(await response.json())
}
