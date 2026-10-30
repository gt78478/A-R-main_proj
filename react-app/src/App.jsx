import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import FavoritesPanel from './components/FavoritesPanel'
import Home from './pages/Home'
import Events from './pages/Events'
import EventPage from './pages/EventPage'
import AddEvent from './pages/AddEvent'
import demoEvents from './data/events'

function App() {
  const [events, setEvents] = useState(demoEvents)
  const [favorites, setFavorites] = useState([])
  const [isFavoritesOpen, setIsFavoritesOpen] = useState(false)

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
