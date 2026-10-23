import { Link } from 'react-router-dom'
import UpcomingEvent from '../components/UpcomingEvent'

function Home({ events, favorites, onToggleFavorite }) {
  return (
    <>
      <section className="intro">
        <h1>Мероприятия города</h1>
        <p>Выбирайте события, смотрите подробности и добавляйте их в избранное.</p>
        <Link className="button" to="/events">
          Все мероприятия
        </Link>
      </section>

      <section>
        <h2 className="section-title">Ближайшие события</h2>
        <div className="upcoming-list">
          {events.slice(0, 3).map((event) => (
            <UpcomingEvent
              key={event.id}
              event={event}
              isFavorite={favorites.some((item) => item.id === event.id)}
              onToggleFavorite={onToggleFavorite}
            />
          ))}
        </div>
      </section>
    </>
  )
}

export default Home
