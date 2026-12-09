import { useEffect, useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import FavoritesPanel from './components/FavoritesPanel'
import Home from './pages/Home'
import Events from './pages/Events'
import EventPage from './pages/EventPage'
import AddEvent from './pages/AddEvent'
import { fetchEvents } from './api'

function App() {
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [isFallback, setIsFallback] = useState(false)
  const [favorites, setFavorites] = useState([])
  const [isFavoritesOpen, setIsFavoritesOpen] = useState(false)

  useEffect(() => {
    async function loadEvents() {
      try {
        const data = await fetchEvents()
        setEvents(data.events)
        setIsFallback(data.isFallback)
      } catch {
        setError('Ошибка при загрузке данных')
      } finally {
        setLoading(false)
      }
    }

    loadEvents()
  }, [])

  function toggleFavorite(event) {
    setFavorites((current) =>
      current.some((item) => item.id === event.id)
        ? current.filter((item) => item.id !== event.id)
        : [...current, event],
    )
  }

  function deleteEvent(id) {
    setEvents((current) => current.filter((event) => event.id !== id))
    setFavorites((current) => current.filter((event) => event.id !== id))
  }

  function addEvent(event) {
    setEvents((current) => [event, ...current])
  }

  return (
    <div className="app">
      <Header
        favoritesCount={favorites.length}
        onOpenFavorites={() => setIsFavoritesOpen(true)}
      />

      <main className="main">
        {loading && <p className="status">Загрузка...</p>}
        {error && <p className="status error">{error}</p>}
        {!loading && !error && !isFallback && (
          <p className="status success">Данные успешно загружены</p>
        )}
        {!loading && isFallback && (
          <p className="status success">API недоступен — показаны сохранённые данные</p>
        )}

        <Routes>
          <Route
            path="/"
            element={
              <Home
                events={events}
                favorites={favorites}
                onToggleFavorite={toggleFavorite}
              />
            }
          />
          <Route
            path="/events"
            element={
              <Events
                events={events}
                favorites={favorites}
                onToggleFavorite={toggleFavorite}
              />
            }
          />
          <Route
            path="/events/:id"
            element={
              <EventPage
                events={events}
                favorites={favorites}
                onToggleFavorite={toggleFavorite}
                onDelete={deleteEvent}
              />
            }
          />
          <Route path="/add" element={<AddEvent onAdd={addEvent} />} />
        </Routes>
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
