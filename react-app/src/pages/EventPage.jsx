import { Link, useParams } from 'react-router-dom'

function EventPage({ events, favorites, onToggleFavorite }) {
  const { id } = useParams()
  const event = events.find((item) => item.id === id)

  if (!event) {
    return (
      <section className="not-found">
        <h1>Мероприятие не найдено</h1>
        <Link className="button" to="/events">
          Вернуться к мероприятиям
        </Link>
      </section>
    )
  }

  const isFavorite = favorites.some((item) => item.id === event.id)

  return (
    <article className="event-details">
      <Link className="back-link" to="/events">
        ← Все мероприятия
      </Link>

      <span className="event-category">{event.category}</span>
      <h1>{event.name}</h1>
      <p className="event-details-description">{event.description}</p>

      <dl className="details-list">
        <div>
          <dt>Дата</dt>
          <dd>{event.date}</dd>
        </div>
        <div>
          <dt>Время</dt>
          <dd>{event.time}</dd>
        </div>
        <div>
          <dt>Место</dt>
          <dd>{event.place}</dd>
        </div>
      </dl>

      <button
        className={isFavorite ? 'button secondary' : 'button'}
        type="button"
        onClick={() => onToggleFavorite(event)}
      >
        {isFavorite ? 'Убрать из избранного' : 'Добавить в избранное'}
      </button>
    </article>
  )
}

export default EventPage
