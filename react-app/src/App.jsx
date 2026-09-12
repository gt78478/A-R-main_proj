import { useState } from 'react'
import EventCard from './components/EventCard'
import FavoritesPanel from './components/FavoritesPanel'

const events = [
  {
    id: '1',
    name: 'Городской фестиваль музыки',
    date: '2026-09-19',
    time: '18:00',
    place: 'Парк Горького',
    category: 'Музыка',
    description: 'Выступления местных групп и оркестра на открытой сцене.',
  },
  {
    id: '2',
    name: 'Выставка современного искусства',
    date: '2026-09-24',
    time: '12:00',
    place: 'Музей современного искусства',
    category: 'Выставка',
    description: 'Работы молодых художников и интерактивные инсталляции.',
  },
  {
    id: '3',
    name: 'Лекция о космосе',
    date: '2026-10-02',
    time: '19:30',
    place: 'Библиотека имени Ленина',
    category: 'Лекция',
    description: 'Разговор о современных телескопах и исследовании планет.',
  },
]

function App() {
  const [favorites, setFavorites] = useState([])
  const [isFavoritesOpen, setIsFavoritesOpen] = useState(false)

  function toggleFavorite(event) {
    setFavorites((current) =>
      current.some((item) => item.id === event.id)
        ? current.filter((item) => item.id !== event.id)
        : [...current, event],
    )
  }

  return (
    <div className="app">
      <header className="header">
        <a className="logo" href="/">
          Афиша
        </a>
        <button
          className="favorites-button"
          type="button"
          onClick={() => setIsFavoritesOpen(true)}
        >
          Избранное ({favorites.length})
        </button>
      </header>

      <main className="main">
        <section className="intro">
          <h1>Мероприятия города</h1>
          <p>Выбирайте события и добавляйте их в избранное.</p>
        </section>

        <div className="events-grid">
          {events.map((event) => (
            <EventCard
              key={event.id}
              event={event}
              isFavorite={favorites.some((item) => item.id === event.id)}
              onToggleFavorite={toggleFavorite}
            />
          ))}
        </div>
      </main>

      {isFavoritesOpen && (
        <FavoritesPanel
          favorites={favorites}
          onClose={() => setIsFavoritesOpen(false)}
          onClear={() => setFavorites([])}
        />
      )}
    </div>
  )
}

export default App
