import EventList from '../components/EventList'

function Events({ events, favorites, onToggleFavorite }) {
  return (
    <>
      <div className="page-head">
        <h1>Мероприятия</h1>
        <p>Все события афиши.</p>
      </div>

      <EventList
        events={events}
        favorites={favorites}
        onToggleFavorite={onToggleFavorite}
      />
    </>
  )
}

export default Events
