import { Link, useNavigate, useParams } from 'react-router-dom'

function EventPage({ events, favorites, onToggleFavorite, onDelete }) {
  const { id } = useParams()
  const navigate = useNavigate()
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

  function handleDelete() {
    onDelete(event.id)
    navigate('/events')
  }

  return (
    <article className="event-details">
      <Link className="back-link" to="/events">
        ← Все мероприятия
      </Link>

      <span className="event-category">{event.category}</span>
      <h1>{event.name}</h1>
      {event.image && <img className="event-details-image" src={event.image} alt="" />}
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

      <div className="actions">
        <button
          className={isFavorite ? 'button secondary' : 'button'}
          type="button"
          onClick={() => onToggleFavorite(event)}
        >
          {isFavorite ? 'Убрать из избранного' : 'Добавить в избранное'}
        </button>

        <button className="button danger" type="button" onClick={handleDelete}>
          Удалить мероприятие
        </button>
      </div>
    </article>
  )
}

export default EventPage
