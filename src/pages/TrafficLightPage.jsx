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
    selectSignal,
    startAutomatic,
    stopAutomatic,
    toggleOrientation,
  } = useTrafficLights()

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
        onSelect={selectSignal}
        onStart={startAutomatic}
        onStop={stopAutomatic}
        onToggleOrientation={toggleOrientation}
      />
    </div>
  )
}

export default TrafficLightPage