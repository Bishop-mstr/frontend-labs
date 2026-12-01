import { useEffect, useState } from 'react'
import Light from './Light'
import StatsBar from './StatsBar'
import './TrafficLights.css'

const CYCLE = ['red', 'yellow', 'green', 'yellow']

function TrafficLights({ orientation = 'vertical' }) {
  const [phaseIndex, setPhaseIndex] = useState(0)
  const [isAutomatic, setIsAutomatic] = useState(false)
  const [clicks, setClicks] = useState({
    red: 0,
    yellow: 0,
    green: 0,
  })
  const [currentOrientation, setCurrentOrientation] = useState(orientation)

  useEffect(() => {
    if (!isAutomatic) {
      return
    }

    const timerId = setInterval(() => {
      setPhaseIndex((prev) => (prev + 1) % CYCLE.length)
    }, 1000)

    return () => {
      clearInterval(timerId)
    }
  }, [isAutomatic])

  const currentSignal = CYCLE[phaseIndex]
  const directionClass = currentOrientation === 'horizontal' ? 'horizontal' : 'vertical'
  const totalClicks = clicks.red + clicks.yellow + clicks.green
  const orientationLabel =
    currentOrientation === 'vertical'
      ? 'Вертикальна орієнтація'
      : 'Горизонтальна орієнтація'

  function handleSelect(color) {
    if (isAutomatic) {
      return
    }
    setPhaseIndex(CYCLE.indexOf(color))
    setClicks((prev) => ({
      ...prev,
      [color]: prev[color] + 1,
    }))
  }

  function handleStart() {
    setIsAutomatic(true)
  }

  function handleStop() {
    setIsAutomatic(false)
  }

  function handleToggleOrientation() {
    setCurrentOrientation((prev) => (prev === 'vertical' ? 'horizontal' : 'vertical'))
  }

  return (
    <div style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center' }}>
      <StatsBar
        currentSignal={currentSignal}
        clicks={clicks}
        totalClicks={totalClicks}
        orientationLabel={orientationLabel}
        isAutomatic={isAutomatic}
        onStart={handleStart}
        onStop={handleStop}
        onToggleOrientation={handleToggleOrientation}
      />
      <div className={`traffic-lights ${directionClass}`}>
        <Light color="red" isActive={currentSignal === 'red'} onSelect={handleSelect} />
        <Light color="yellow" isActive={currentSignal === 'yellow'} onSelect={handleSelect} />
        <Light color="green" isActive={currentSignal === 'green'} onSelect={handleSelect} />
      </div>
    </div>
  )
}

export default TrafficLights