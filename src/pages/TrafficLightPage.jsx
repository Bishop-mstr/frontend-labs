import TrafficLights from '../components/TrafficLights'
import { useTrafficLights } from '../context/trafficLightsContext'

function TrafficLightPage() {
  const {
    currentSignal,
    clicks,
    totalClicks,
    orientation,
    orientationLabel,
    isAutomatic,
    serverSignal,
    loadStatus,
    loadError,
    saveStatus,
    saveError,
    reloadTrafficLights,
    saveCurrentSignal,
    selectSignal,
    startAutomatic,
    stopAutomatic,
    toggleOrientation,
  } = useTrafficLights()

  if (loadStatus === 'loading') {
    return (
      <div>
        <h1>Світлофор</h1>
        <p>Завантаження даних світлофора…</p>
      </div>
    )
  }

  if (loadStatus === 'error') {
    return (
      <div>
        <h1>Світлофор</h1>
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
    <div>
      <h1>Світлофор</h1>
      <TrafficLights
        currentSignal={currentSignal}
        clicks={clicks}
        totalClicks={totalClicks}
        orientation={orientation}
        orientationLabel={orientationLabel}
        isAutomatic={isAutomatic}
        serverSignal={serverSignal}
        saveStatus={saveStatus}
        saveError={saveError}
        onSelect={selectSignal}
        onStart={startAutomatic}
        onStop={stopAutomatic}
        onToggleOrientation={toggleOrientation}
        onSave={saveCurrentSignal}
      />
    </div>
  )
}

export default TrafficLightPage