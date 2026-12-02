import { useEffect, useState } from 'react'
import { listTrafficLights, updateTrafficLightState } from '../api/trafficLightsApi'
import { TrafficLightsContext } from './trafficLightsContext'

const CYCLE = ['red', 'yellow', 'green', 'yellow']

function signalToPhaseIndex(signal) {
  const index = CYCLE.indexOf(signal)
  return index === -1 ? 0 : index
}

function TrafficLightsProvider({ children }) {
  const [phaseIndex, setPhaseIndex] = useState(0)
  const [isAutomatic, setIsAutomatic] = useState(false)
  const [clicks, setClicks] = useState({
    red: 0,
    yellow: 0,
    green: 0,
  })
  const [orientation, setOrientation] = useState('vertical')

  const [serverTrafficLights, setServerTrafficLights] = useState([])
  const [loadStatus, setLoadStatus] = useState('loading')
  const [loadError, setLoadError] = useState('')
  const [saveStatus, setSaveStatus] = useState('idle')
  const [saveError, setSaveError] = useState('')

  useEffect(() => {
    let cancelled = false

    async function loadInitial() {
      try {
        const items = await listTrafficLights()
        if (cancelled) {
          return
        }
        const mainItem = items.find((item) => item.id === 'main')
        if (!mainItem) {
          throw new Error('Запис main не знайдено на сервері')
        }
        setServerTrafficLights(items)
        setPhaseIndex(signalToPhaseIndex(mainItem.currentSignal))
        setLoadStatus('success')
      } catch (error) {
        if (cancelled) {
          return
        }
        setLoadError(error.message || 'Не вдалося завантажити дані світлофора')
        setLoadStatus('error')
      }
    }

    loadInitial()

    return () => {
      cancelled = true
    }
  }, [])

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

  const mainRecord = serverTrafficLights.find((item) => item.id === 'main') || null
  const serverSignal = mainRecord ? mainRecord.currentSignal : null

  async function reloadTrafficLights() {
    setLoadStatus('loading')
    setLoadError('')

    try {
      const items = await listTrafficLights()
      const mainItem = items.find((item) => item.id === 'main')
      if (!mainItem) {
        throw new Error('Запис main не знайдено на сервері')
      }
      setServerTrafficLights(items)
      setPhaseIndex(signalToPhaseIndex(mainItem.currentSignal))
      setLoadStatus('success')
    } catch (error) {
      setLoadError(error.message || 'Не вдалося завантажити дані світлофора')
      setLoadStatus('error')
    }
  }

  async function saveCurrentSignal() {
    if (saveStatus === 'loading') {
      return
    }

    setSaveStatus('loading')
    setSaveError('')

    try {
      const updated = await updateTrafficLightState('main', currentSignal)
      setServerTrafficLights((prev) => {
        const exists = prev.some((item) => item.id === updated.id)
        if (exists) {
          return prev.map((item) => (item.id === updated.id ? updated : item))
        }
        return [...prev, updated]
      })
      setSaveStatus('success')
    } catch (error) {
      setSaveError(error.message || 'Не вдалося зберегти поточний сигнал')
      setSaveStatus('error')
    }
  }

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
    serverTrafficLights,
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
  }

  return (
    <TrafficLightsContext.Provider value={value}>
      {children}
    </TrafficLightsContext.Provider>
  )
}

export default TrafficLightsProvider