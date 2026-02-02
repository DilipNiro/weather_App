function HistoryList({ history, onSelectCity, onClearHistory }) {
  if (!history || history.length === 0) {
    return (
      <>
        <div className="history-controls">
          <button className="btn-secondary" onClick={onClearHistory}>
            Effacer l'historique
          </button>
        </div>
        <ul className="history-list" aria-live="polite">
          <li className="history-item">Aucun historique pour le moment.</li>
        </ul>
      </>
    )
  }

  return (
    <>
      <div className="history-controls">
        <button className="btn-secondary" onClick={onClearHistory}>
          Effacer l'historique
        </button>
      </div>
      <ul className="history-list" aria-live="polite">
        {history.map((item, idx) => {
          const date = new Date(item.timestamp)
          const dateStr = date.toLocaleString('fr-FR', {
            dateStyle: 'short',
            timeStyle: 'short'
          })
          const tempPart = item.temp !== null ? ` — ${item.temp}°C` : ''

          return (
            <li
              key={idx}
              className="history-item"
              onClick={() => onSelectCity(item.city)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  onSelectCity(item.city)
                }
              }}
              tabIndex={0}
              title={`Rechercher ${item.city}`}
            >
              <span className="history-meta">
                <strong>
                  {item.city}{item.country ? ', ' + item.country : ''}
                </strong>
                {tempPart}
              </span>
              <small className="history-meta">{dateStr}</small>
            </li>
          )
        })}
      </ul>
    </>
  )
}

export default HistoryList
