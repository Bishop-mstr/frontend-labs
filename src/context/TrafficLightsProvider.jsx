import { useEffect, useState } from 'react'
import { TrafficLightsContext } from './trafficLightsContext'

const CYCLE = ['red', 'yellow', 'green', 'yellow']

function TrafficLightsProvider({ children }) {
  const [phaseIndex, setPhaseIndex] = useState(0)
  const [isAutomatic, setIsAutomatic] = useState(false)
  const [clicks, setClicks] = useState({
    red: 0,
    yellow: 0,
    green: 0,
  })
  const [orientation, setOrientation] = useState('vertical')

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
  const totalClicks = clicks.red + clicks.yellow + clicks.green
  const orientationLabel =
    orientation === 'vertical'
      ? 'Вертикальна орієнтація'
      : 'Горизонтальна орієнтація'

  function selectSignal(color) {
    if (isAutomatic) {
      return
    }
    setPhaseIndex(CYCLE.indexOf(color))
    setClicks((prev) => ({
      ...prev,
      [color]: prev[color] + 1,
    }))
  }

  function startAutomatic() {
    setIsAutomatic(true)
  }

  function stopAutomatic() {
    setIsAutomatic(false)
  }

  function toggleOrientation() {
    setOrientation((prev) => (prev === 'vertical' ? 'horizontal' : 'vertical'))
  }

  const value = {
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
  }

  return (
    <TrafficLightsContext.Provider value={value}>
      {children}
    </TrafficLightsContext.Provider>
  )
}

export default TrafficLightsProvider