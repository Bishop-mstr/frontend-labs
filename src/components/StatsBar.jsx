import './StatsBar.css'

function StatsBar({
  currentSignal,
  clicks,
  totalClicks,
  orientationLabel,
  isAutomatic,
  onStart,
  onStop,
  onToggleOrientation,
  showStats = true,
  showControls = true,
}) {
  const modeLabel = isAutomatic ? 'Автоматичний' : 'Ручний'

  return (
    <div className="stats-bar">
      {showStats && (
        <>
          <div className="stats-row">
            <span>Режим:</span>
            <strong>{modeLabel}</strong>
          </div>
          <div className="stats-row">
            <span>Активний сигнал:</span>
            <strong>{currentSignal}</strong>
          </div>
          <div className="stats-row">
            <span>Орієнтація:</span>
            <strong>{orientationLabel}</strong>
          </div>
          <div className="stats-counts">
            <span>Red: {clicks.red}</span>
            <span>Yellow: {clicks.yellow}</span>
            <span>Green: {clicks.green}</span>
          </div>
          <div className="stats-row">
            <span>Усього натискань:</span>
            <strong>{totalClicks}</strong>
          </div>
        </>
      )}
      {showControls && (
        <>
          <div className="stats-actions">
            <button
              type="button"
              className="stats-toggle-btn"
              onClick={onStart}
              disabled={isAutomatic}
            >
              Запустити
            </button>
            <button
              type="button"
              className="stats-toggle-btn"
              onClick={onStop}
              disabled={!isAutomatic}
            >
              Зупинити
            </button>
          </div>
          <button
            type="button"
            className="stats-toggle-btn"
            onClick={onToggleOrientation}
          >
            Змінити орієнтацію
          </button>
        </>
      )}
    </div>
  )
}

export default StatsBar