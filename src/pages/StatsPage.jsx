import StatsBar from '../components/StatsBar'
import { useTrafficLights } from '../context/trafficLightsContext'

function StatsPage() {
  const {
    currentSignal,
    clicks,
    totalClicks,
    orientationLabel,
    isAutomatic,
    serverSignal,
    loadStatus,
    loadError,
    reloadTrafficLights,
  } = useTrafficLights()

  if (loadStatus === 'loading') {
    return (
      <div>
        <h1>Статистика</h1>
        <p>Завантаження даних світлофора…</p>
      </div>
    )
  }

  if (loadStatus === 'error') {
    return (
      <div>
        <h1>Статистика</h1>
        <p>Не вдалося завантажити збережений серверний стан: {loadError}</p>
        <button
          type="button"
          className="stats-toggle-btn"
          onClick={reloadTrafficLights}
        >
          Повторити
        </button>
      </div>
    )
  }

  return (
    <div style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center' }}>
      <h1>Статистика</h1>
      <StatsBar
        currentSignal={currentSignal}
        clicks={clicks}
        totalClicks={totalClicks}
        orientationLabel={orientationLabel}
        isAutomatic={isAutomatic}
        serverSignal={serverSignal}
        showStats={true}
        showControls={false}
      />
    </div>
  )
}

export default StatsPage