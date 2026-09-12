function FavoritesPanel({ favorites, onClose, onClear }) {
  return (
    <div className="panel-backdrop" onClick={onClose}>
      <aside className="favorites-panel" onClick={(event) => event.stopPropagation()}>
        <div className="panel-header">
          <h2>Избранное</h2>
          <button
            className="panel-close"
            type="button"
            aria-label="Очистить избранное"
            onClick={onClear}
          >
            ×
          </button>
        </div>

        {favorites.length === 0 ? (
          <p className="panel-empty">Список избранного пуст.</p>
        ) : (
          <ul className="favorites-list">
            {favorites.map((event) => (
              <li key={event.id}>
                <strong>{event.name}</strong>
                <span>
                  {event.date}, {event.time}
                </span>
              </li>
            ))}
          </ul>
        )}

        <button className="button secondary" type="button" onClick={onClose}>
          Закрыть
        </button>
      </aside>
    </div>
  )
}

export default FavoritesPanel
