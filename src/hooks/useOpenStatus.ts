import { useEffect, useState } from 'react'
import { getShopClock, toMinutes } from 'src/core/helpers/time.ts'
import { business } from 'src/data/business.ts'

interface OpenStatus {
  isOpen: boolean
  /** Closing time when open, opening time when closed. */
  time: string
}

const getStatus = (): OpenStatus => {
  const { minutes } = getShopClock()
  const isOpen = minutes >= toMinutes(business.hours.opens) && minutes < toMinutes(business.hours.closes)
  return { isOpen, time: isOpen ? business.hours.closes : business.hours.opens }
}

/** Open or closed right now in Tbilisi, refreshed every minute. */
const useOpenStatus = (): OpenStatus => {
  const [status, setStatus] = useState(getStatus)

  useEffect(() => {
    const timer = window.setInterval(() => setStatus(getStatus()), 60_000)
    return () => window.clearInterval(timer)
  }, [])

  return status
}

export default useOpenStatus
