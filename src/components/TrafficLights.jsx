import Light from './Light'

function TrafficLights({ currentSignal, orientation, onSelect, disabled = false }) {
  const isHorizontal = orientation === 'horizontal'

  return (
    <div
      className={`inline-flex items-center justify-center gap-3 p-4 bg-neutral-900 rounded-3xl border-2 border-neutral-700 shadow-xl ${
        isHorizontal ? 'flex-row' : 'flex-col'
      }`}
    >
      <Light
        color="red"
        isActive={currentSignal === 'red'}
        onSelect={onSelect}
        disabled={disabled}
      />
      <Light
        color="yellow"
        isActive={currentSignal === 'yellow'}
        onSelect={onSelect}
        disabled={disabled}
      />
      <Light
        color="green"
        isActive={currentSignal === 'green'}
        onSelect={onSelect}
        disabled={disabled}
      />
    </div>
  )
}

export default TrafficLights