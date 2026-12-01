import StatsBar from '../components/StatsBar'
import { useTrafficLights } from '../context/trafficLightsContext'

function StatsPage() {
  const {
    currentSignal,
    clicks,
    totalClicks,
    orientationLabel,
    isAutomatic,
  } = useTrafficLights()

  return (
    <div style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center' }}>
      <h1>Статистика</h1>
      <StatsBar
        currentSignal={currentSignal}
        clicks={clicks}
        totalClicks={totalClicks}
        orientationLabel={orientationLabel}
        isAutomatic={isAutomatic}
        showControls={false}
      />
    </div>
  )
}

export default StatsPage