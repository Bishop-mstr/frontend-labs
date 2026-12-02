import TrafficLights from '../components/TrafficLights'
import { useTrafficLights } from '../context/trafficLightsContext'

const COLOR_NAMES = {
  red: 'Червоний',
  yellow: 'Жовтий',
  green: 'Зелений',
}

function TrafficLightPage() {
  const {
    currentSignal,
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
      <div role="status" className="alert bg-slate-100 border border-slate-300 text-slate-800 max-w-xl mx-auto shadow-sm">
        <span className="loading loading-spinner loading-sm text-slate-700" aria-hidden="true" />
        <span>Завантажуємо стан світлофора з сервера…</span>
      </div>
    )
  }

  if (loadStatus === 'error') {
    return (
      <div role="alert" className="alert bg-rose-50 border border-rose-200 text-rose-800 max-w-xl mx-auto shadow-sm">
        <div className="flex flex-1 flex-col gap-1">
          <span className="font-semibold">Не вдалося завантажити дані.</span>
          <span className="text-sm">{loadError}</span>
        </div>
        <button type="button" className="btn btn-sm btn-outline border-rose-400 text-rose-700 hover:bg-rose-600 hover:text-white" onClick={reloadTrafficLights}>
          Повторити
        </button>
      </div>
    )
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 max-w-4xl mx-auto">
      <section className="card bg-white shadow-sm border border-slate-200">
        <div className="card-body items-center justify-between p-6 min-h-[420px]">
          <h2 className="card-title text-xl font-bold text-slate-900">Світлофор</h2>

          <div className="w-72 h-72 flex items-center justify-center">
            <TrafficLights
              currentSignal={currentSignal}
              orientation={orientation}
              onSelect={selectSignal}
              disabled={isAutomatic}
            />
          </div>

          <div className="flex flex-col items-center gap-2">
            <div className="flex items-center gap-2 text-sm text-slate-700">
              <span>Активний сигнал:</span>
              <span className="badge bg-slate-900 text-white font-semibold px-3 py-1">
                {COLOR_NAMES[currentSignal] || currentSignal}
              </span>
            </div>

            {isAutomatic && (
              <p className="text-xs text-slate-500 text-center">
                Ручний вибір вимкнено під час автоматичного режиму.
              </p>
            )}
          </div>
        </div>
      </section>

      <section className="card bg-white shadow-sm border border-slate-200">
        <div className="card-body gap-5 min-h-[420px] justify-between p-6">
          <div>
            <h2 className="card-title text-xl font-bold text-slate-900 mb-4">Панель керування</h2>

            <div className="flex flex-col gap-2.5 text-sm bg-slate-50 p-4 rounded-xl border border-slate-200 text-slate-700">
              <div className="flex justify-between items-center">
                <span>Режим:</span>
                <span className={`badge ${isAutomatic ? 'bg-emerald-100 text-emerald-800 border-emerald-300' : 'bg-slate-200 text-slate-700 border-slate-300'}`}>
                  {isAutomatic ? 'Автоматичний' : 'Ручний'}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span>Орієнтація:</span>
                <span className="font-semibold text-slate-900">{orientationLabel}</span>
              </div>
              <div className="flex justify-between items-center">
                <span>На сервері збережено:</span>
                <span className="font-semibold capitalize text-slate-900">
                  {serverSignal ? COLOR_NAMES[serverSignal] || serverSignal : '—'}
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <div className="flex gap-3">
              <button
                type="button"
                className="btn flex-1 bg-slate-900 hover:bg-slate-800 text-white border-0 shadow-sm"
                onClick={startAutomatic}
                disabled={isAutomatic}
              >
                Запустити
              </button>
              <button
                type="button"
                className="btn btn-outline flex-1 border-rose-300 text-rose-700 hover:bg-rose-600 hover:text-white hover:border-rose-600"
                onClick={stopAutomatic}
                disabled={!isAutomatic}
              >
                Зупинити
              </button>
            </div>

            <button
              type="button"
              className="btn btn-outline border-slate-300 text-slate-700 hover:bg-slate-100 hover:border-slate-400"
              onClick={toggleOrientation}
            >
              Змінити орієнтацію
            </button>

            <button
              type="button"
              className="btn bg-slate-800 hover:bg-slate-700 text-white border-0 shadow-sm"
              onClick={saveCurrentSignal}
              disabled={saveStatus === 'loading'}
              aria-busy={saveStatus === 'loading'}
            >
              {saveStatus === 'loading' ? (
                <>
                  <span className="loading loading-spinner loading-xs text-white" aria-hidden="true" />
                  Збереження…
                </>
              ) : (
                'Зберегти поточний сигнал'
              )}
            </button>

            {saveStatus === 'success' && (
              <div role="status" className="alert bg-emerald-50 border border-emerald-200 text-emerald-800 py-2.5 text-sm shadow-sm">
                <span>Сигнал успішно збережено на сервері!</span>
              </div>
            )}

            {saveStatus === 'error' && (
              <div role="alert" className="alert bg-rose-50 border border-rose-200 text-rose-800 py-2.5 text-sm shadow-sm">
                <span>Помилка збереження: {saveError}</span>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}

export default TrafficLightPage