const COLOR_NAMES = {
  red: 'Червоний',
  yellow: 'Жовтий',
  green: 'Зелений',
}

function StatsBar({
  currentSignal,
  clicks,
  totalClicks,
  orientationLabel,
  isAutomatic,
  serverSignal,
}) {
  const modeLabel = isAutomatic ? 'Автоматичний' : 'Ручний'

  return (
    <div className="flex flex-col gap-6 w-full max-w-4xl mx-auto">
      <div className="stats stats-vertical lg:stats-horizontal shadow-sm bg-white border border-slate-200 w-full text-slate-800">
        <div className="stat">
          <div className="stat-title text-slate-500 font-medium">Режим</div>
          <div className="stat-value text-xl font-bold mt-1">
            <span className={`badge ${isAutomatic ? 'bg-emerald-100 text-emerald-800 border-emerald-300' : 'bg-slate-200 text-slate-700 border-slate-300'}`}>
              {modeLabel}
            </span>
          </div>
          <div className="stat-desc text-xs text-slate-500 mt-1">{orientationLabel}</div>
        </div>

        <div className="stat">
          <div className="stat-title text-slate-500 font-medium">Активний сигнал</div>
          <div className="stat-value text-xl font-bold mt-1">
            <span className="badge bg-slate-900 text-white font-semibold">
              {COLOR_NAMES[currentSignal] || currentSignal}
            </span>
          </div>
          <div className="stat-desc text-xs text-slate-500 mt-1">
            На сервері: {serverSignal ? COLOR_NAMES[serverSignal] || serverSignal : '—'}
          </div>
        </div>

        <div className="stat">
          <div className="stat-title text-slate-500 font-medium">Усього натискань</div>
          <div className="stat-value text-2xl font-black text-slate-900 mt-1">
            {totalClicks}
          </div>
          <div className="stat-desc text-xs text-slate-500 mt-1">Сума ручних кліків</div>
        </div>
      </div>

      <div className="stats stats-vertical sm:stats-horizontal shadow-sm bg-white border border-slate-200 w-full text-slate-800">
        <div className="stat">
          <div className="stat-title text-red-600 font-semibold">Червоний</div>
          <div className="stat-value text-2xl font-bold text-slate-900">{clicks.red}</div>
          <div className="stat-desc text-xs text-slate-500">натискань</div>
        </div>

        <div className="stat">
          <div className="stat-title text-amber-600 font-semibold">Жовтий</div>
          <div className="stat-value text-2xl font-bold text-slate-900">{clicks.yellow}</div>
          <div className="stat-desc text-xs text-slate-500">натискань</div>
        </div>

        <div className="stat">
          <div className="stat-title text-emerald-600 font-semibold">Зелений</div>
          <div className="stat-value text-2xl font-bold text-slate-900">{clicks.green}</div>
          <div className="stat-desc text-xs text-slate-500">натискань</div>
        </div>
      </div>
    </div>
  )
}

export default StatsBar