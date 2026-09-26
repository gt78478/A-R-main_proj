import EventCard from './EventCard'

function EventList({ events, favorites, onToggleFavorite }) {
  if (events.length === 0) {
    return <p className="empty-state">Мероприятия не найдены.</p>
  }

  return (
    <div className="events-grid">
      {events.map((event) => (
        <EventCard
          key={event.id}
          event={event}
          isFavorite={favorites.some((item) => item.id === event.id)}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </div>
  )
}

export default EventList
