import { useState } from 'react'
import EventList from '../components/EventList'

function Events({ events, favorites, onToggleFavorite }) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('Все')

  const categories = ['Все', ...new Set(events.map((event) => event.category))]

  const filteredEvents = events.filter((event) => {
    const text = query.trim().toLowerCase()
    const matchesQuery =
      text === '' ||
      event.name.toLowerCase().includes(text) ||
      event.place.toLowerCase().includes(text)
    const matchesCategory = category === 'Все' || event.category === category

    return matchesQuery && matchesCategory
  })

  return (
    <>
      <div className="page-head">
        <h1>Мероприятия</h1>
        <p>Найдите событие по названию, месту или категории.</p>
      </div>

      <div className="filters">
        <label className="filter-field">
          Поиск
          <input
            type="search"
            value={query}
            placeholder="Название или место"
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>

        <label className="filter-field">
          Категория
          <select value={category} onChange={(event) => setCategory(event.target.value)}>
            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>

        <span className="filters-count">Найдено: {filteredEvents.length}</span>
      </div>

      <EventList
        events={filteredEvents}
        favorites={favorites}
        onToggleFavorite={onToggleFavorite}
      />
    </>
  )
}

export default Events
