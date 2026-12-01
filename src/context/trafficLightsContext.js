import { createContext, useContext } from 'react'

export const TrafficLightsContext = createContext(null)

export function useTrafficLights() {
  return useContext(TrafficLightsContext)
}