import { Link } from 'react-router-dom'

function UpcomingEvent({ event, isFavorite, onToggleFavorite }) {
  return (
    <article className="upcoming-item">
      <div className="upcoming-date">
        <strong>{event.date.slice(8, 10)}</strong>
        <span>{event.date.slice(5, 7)}</span>
      </div>

      <div className="upcoming-text">
        <h2>
          <Link to={`/events/${event.id}`}>{event.name}</Link>
        </h2>
        <p>
          {event.time} · {event.place}
        </p>
      </div>

      <button
        className={isFavorite ? 'favorite-button active' : 'favorite-button'}
        type="button"
        onClick={() => onToggleFavorite(event)}
      >
        {isFavorite ? 'В избранном' : 'В избранное'}
      </button>
    </article>
  )
}

export default UpcomingEvent
