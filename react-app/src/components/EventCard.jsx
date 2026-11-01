import { Link } from 'react-router-dom'

function EventCard({ event, isFavorite, onToggleFavorite }) {
  return (
    <article className="event-card">
      {event.image && (
        <img className="event-image" src={event.image} alt="" loading="lazy" />
      )}

      <div className="event-card-top">
        <span className="event-category">{event.category}</span>
        <button
          className={isFavorite ? 'favorite-button active' : 'favorite-button'}
          type="button"
          onClick={() => onToggleFavorite(event)}
        >
          {isFavorite ? 'В избранном' : 'В избранное'}
        </button>
      </div>

      <h2 className="event-name">
        <Link to={`/events/${event.id}`}>{event.name}</Link>
      </h2>
      <p className="event-description">{event.description}</p>

      <div className="event-info">
        <span>{event.date}</span>
        <span>{event.time}</span>
        <span>{event.place}</span>
      </div>
    </article>
  )
}

export default EventCard
