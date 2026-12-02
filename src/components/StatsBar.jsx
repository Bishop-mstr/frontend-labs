import './StatsBar.css'

function StatsBar({
  currentSignal,
  clicks,
  totalClicks,
  orientationLabel,
  isAutomatic,
  serverSignal,
  saveStatus,
  saveError,
  onStart,
  onStop,
  onToggleOrientation,
  onSave,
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
            <span>Сигнал на сервері:</span>
            <strong>{serverSignal || '-'}</strong>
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
          <div className="stats-row">
            <span>На сервері збережено:</span>
            <strong>{serverSignal || '-'}</strong>
          </div>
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
          <button
            type="button"
            className="stats-toggle-btn"
            onClick={onSave}
            disabled={saveStatus === 'loading'}
          >
            {saveStatus === 'loading' ? 'Збереження…' : 'Зберегти поточний сигнал'}
          </button>
          {saveStatus === 'success' && (
            <p className="stats-status-ok">Збережено на сервері: {serverSignal}</p>
          )}
          {saveStatus === 'error' && (
            <p className="stats-status-error">Помилка збереження: {saveError}</p>
          )}
        </>
      )}
    </div>
  )
}

export default StatsBar