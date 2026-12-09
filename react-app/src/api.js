const API_URL = 'https://demo.theeventscalendar.com/wp-json/tribe/events/v1/events'
const TIMEOUT = 8000
const ATTEMPTS = 2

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

let backupPromise = null

function loadBackup() {
  if (!backupPromise) {
    backupPromise = fetch('/events.json')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Резервные данные недоступны')
        }

        return response.json()
      })
      .catch((error) => {
        backupPromise = null
        throw error
      })
  }

  return backupPromise
}

async function request(url) {
  for (let attempt = 1; attempt <= ATTEMPTS; attempt++) {
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), TIMEOUT)

    try {
      return await fetch(url, { signal: controller.signal })
    } catch (error) {
      if (attempt === ATTEMPTS) {
        throw error
      }

      await new Promise((resolve) => setTimeout(resolve, 1000))
    } finally {
      clearTimeout(timer)
    }
  }
}

export async function fetchEvents() {
  try {
    const response = await request(`${API_URL}?per_page=24`)

    if (!response.ok) {
      throw new Error('Не удалось загрузить мероприятия')
    }

    const data = await response.json()
    return { events: data.events.map(toEvent), isFallback: false }
  } catch (apiError) {
    let data = null

    try {
      data = await loadBackup()
    } catch {
      throw apiError
    }

    return { events: data.events.map(toEvent), isFallback: true }
  }
}

export async function fetchEventById(id) {
  try {
    const response = await request(`${API_URL}/${id}`)

    if (response.status === 404) {
      return null
    }

    if (!response.ok) {
      throw new Error('Не удалось загрузить мероприятие')
    }

    return toEvent(await response.json())
  } catch (apiError) {
    let data = null

    try {
      data = await loadBackup()
    } catch {
      throw apiError
    }

    const found = data.events.find((item) => String(item.id) === id)

    if (!found) {
      throw apiError
    }

    return toEvent(found)
  }
}
