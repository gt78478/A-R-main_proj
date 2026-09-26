import { Link } from 'react-router-dom'
import EventList from '../components/EventList'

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

      <EventList
        events={events.slice(0, 3)}
        favorites={favorites}
        onToggleFavorite={onToggleFavorite}
      />
    </>
  )
}

export default Home
