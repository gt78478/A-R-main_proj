import { Link, NavLink } from 'react-router-dom'

function Header({ favoritesCount, onOpenFavorites }) {
  return (
    <header className="header">
      <Link className="logo" to="/">
        Афиша
      </Link>

      <nav className="nav">
        <NavLink to="/">Главная</NavLink>
        <NavLink to="/events">Мероприятия</NavLink>
        <NavLink to="/add">Добавить</NavLink>
        <a href="http://localhost:4200/calendar">Личный календарь</a>
      </nav>

      <button className="favorites-button" type="button" onClick={onOpenFavorites}>
        Избранное ({favoritesCount})
      </button>
    </header>
  )
}

export default Header
