import { useSyncExternalStore } from 'react'

/** Lets a row in the services menu preselect that service in the booking form. */
let selectedService = ''
const listeners = new Set<() => void>()

export const selectService = (slug: string): void => {
  selectedService = slug
  listeners.forEach(listener => listener())
}

const subscribe = (listener: () => void) => {
  listeners.add(listener)
  return () => { listeners.delete(listener) }
}

export const useSelectedService = (): string => useSyncExternalStore(subscribe, () => selectedService)
