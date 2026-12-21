import { business } from 'src/data/business.ts'

/** Minutes since midnight for "HH:MM". */
export const toMinutes = (time: string): number => {
  const [hours, minutes] = time.split(':').map(Number)
  return hours * 60 + minutes
}

export const fromMinutes = (total: number): string =>
  `${String(Math.floor(total / 60)).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`

interface ShopClock {
  /** Minutes since midnight in the shop's time zone. */
  minutes: number
  /** The shop's calendar date, "YYYY-MM-DD". */
  date: string
}

/** The time at the shop, whatever the visitor's own time zone. */
export const getShopClock = (now = new Date()): ShopClock => {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-CA', { timeZone: business.timeZone, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
      .formatToParts(now)
      .map(({ type, value }) => [type, value])
  )
  return { minutes: Number(parts.hour) * 60 + Number(parts.minute), date: `${parts.year}-${parts.month}-${parts.day}` }
}

/** Calendar dates from the shop's today, as UTC-noon Dates so formatting never slips a day. */
export const getUpcomingDays = (count: number): Array<Date> => {
  const [year, month, day] = getShopClock().date.split('-').map(Number)
  return Array.from({ length: count }, (_, index) => new Date(Date.UTC(year, month - 1, day + index, 12)))
}
