import Light from './Light'
import StatsBar from './StatsBar'
import './TrafficLights.css'

function TrafficLights({
  currentSignal,
  clicks,
  totalClicks,
  orientation,
  orientationLabel,
  isAutomatic,
  serverSignal,
  saveStatus,
  saveError,
  onSelect,
  onStart,
  onStop,
  onToggleOrientation,
  onSave,
}) {
  const directionClass = orientation === 'horizontal' ? 'horizontal' : 'vertical'

  return (
    <div style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center' }}>
      <StatsBar
        currentSignal={currentSignal}
        clicks={clicks}
        totalClicks={totalClicks}
        orientationLabel={orientationLabel}
        isAutomatic={isAutomatic}
        serverSignal={serverSignal}
        saveStatus={saveStatus}
        saveError={saveError}
        onStart={onStart}
        onStop={onStop}
        onToggleOrientation={onToggleOrientation}
        onSave={onSave}
        showStats={false}
        showControls={true}
      />
      <div className={`traffic-lights ${directionClass}`}>
        <Light color="red" isActive={currentSignal === 'red'} onSelect={onSelect} />
        <Light color="yellow" isActive={currentSignal === 'yellow'} onSelect={onSelect} />
        <Light color="green" isActive={currentSignal === 'green'} onSelect={onSelect} />
      </div>
    </div>
  )
}

export default TrafficLights