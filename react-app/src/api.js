const API_URL = 'https://demo.theeventscalendar.com/wp-json/tribe/events/v1/events'

const entities = {
  amp: '&',
  quot: '"',
  apos: "'",
  nbsp: ' ',
  ndash: '–',
  mdash: '—',
  laquo: '«',
  raquo: '»',
  hellip: '…',
  rsquo: '’',
  lsquo: '‘',
  ldquo: '“',
  rdquo: '”',
}

function decodeEntities(text = '') {
  return text
    .replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code)))
    .replace(/&#x([0-9a-f]+);/gi, (_, code) => String.fromCharCode(parseInt(code, 16)))
    .replace(/&([a-z]+);/gi, (match, name) => entities[name.toLowerCase()] || match)
}

function stripHtml(html = '') {
  return decodeEntities(html.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim()
}

function toEvent(item) {
  return {
    id: String(item.id),
    name: decodeEntities(item.title),
    date: item.start_date.slice(0, 10),
    time: item.start_date.slice(11, 16),
    place: decodeEntities(
      [item.venue?.venue, item.venue?.address, item.venue?.city]
        .filter(Boolean)
        .join(', '),
    ),
    category: decodeEntities(item.categories?.[0]?.name || 'Другое'),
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
