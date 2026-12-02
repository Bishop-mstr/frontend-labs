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
      <div role="status" className="alert alert-info max-w-xl mx-auto shadow-md">
        <span className="loading loading-spinner loading-sm" aria-hidden="true" />
        <span>Завантажуємо статистику з сервера…</span>
      </div>
    )
  }

  if (loadStatus === 'error') {
    return (
      <div role="alert" className="alert alert-error max-w-xl mx-auto shadow-md">
        <div className="flex flex-1 flex-col gap-1">
          <span className="font-semibold">Не вдалося завантажити дані.</span>
          <span className="text-sm">{loadError}</span>
        </div>
        <button type="button" className="btn btn-sm btn-outline" onClick={reloadTrafficLights}>
          Повторити
        </button>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold">Статистика світлофора</h1>
      <StatsBar
        currentSignal={currentSignal}
        clicks={clicks}
        totalClicks={totalClicks}
        orientationLabel={orientationLabel}
        isAutomatic={isAutomatic}
        serverSignal={serverSignal}
      />
    </div>
  )
}

export default StatsPage