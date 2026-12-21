import { fromMinutes, getShopClock, toMinutes } from 'src/core/helpers/time.ts'
import type { Dictionary } from 'src/core/i18n'
import type { Locale } from 'src/core/types'
import { business } from 'src/data/business.ts'

/** Minutes between bookable times. */
const SLOT_STEP = 30
/** The last booking starts this long before closing. */
const LAST_SLOT_BEFORE_CLOSE = 60
/** Same-day bookings need this much notice. */
const MIN_NOTICE = 30

export const DAYS_AHEAD = 7

/** Bookable times for a day. Today drops the times that have passed. */
export const getTimeSlots = (isToday: boolean): Array<string> => {
  const start = toMinutes(business.hours.opens)
  const end = toMinutes(business.hours.closes) - LAST_SLOT_BEFORE_CLOSE
  const earliest = isToday ? getShopClock().minutes + MIN_NOTICE : 0
  const slots: Array<string> = []
  for (let minutes = start; minutes <= end; minutes += SLOT_STEP) {
    if (minutes >= earliest) slots.push(fromMinutes(minutes))
  }
  return slots
}

/** Written out, because many browsers ship without Georgian date data and would fall back to English. Sunday first. */
const CALENDAR: Record<Locale, { weekdays: Array<string>, weekdaysShort: Array<string>, months: Array<string>, monthsShort: Array<string> }> = {
  ka: {
    weekdays: ['კვირა', 'ორშაბათი', 'სამშაბათი', 'ოთხშაბათი', 'ხუთშაბათი', 'პარასკევი', 'შაბათი'],
    weekdaysShort: ['კვი', 'ორშ', 'სამ', 'ოთხ', 'ხუთ', 'პარ', 'შაბ'],
    months: ['იანვარი', 'თებერვალი', 'მარტი', 'აპრილი', 'მაისი', 'ივნისი', 'ივლისი', 'აგვისტო', 'სექტემბერი', 'ოქტომბერი', 'ნოემბერი', 'დეკემბერი'],
    monthsShort: ['იან', 'თებ', 'მარ', 'აპრ', 'მაი', 'ივნ', 'ივლ', 'აგვ', 'სექ', 'ოქტ', 'ნოე', 'დეკ']
  },
  en: {
    weekdays: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    weekdaysShort: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    months: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    monthsShort: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  }
}

/** Dates come from getUpcomingDays: UTC noon, so the UTC getters give the shop's calendar day. */
export const formatWeekday = (date: Date, locale: Locale): string => CALENDAR[locale].weekdaysShort[date.getUTCDay()]

export const formatDay = (date: Date, locale: Locale): string => `${date.getUTCDate()} ${CALENDAR[locale].monthsShort[date.getUTCMonth()]}`

export const formatFullDate = (date: Date, locale: Locale): string =>
  `${CALENDAR[locale].weekdays[date.getUTCDay()]}, ${date.getUTCDate()} ${CALENDAR[locale].months[date.getUTCMonth()]}`

interface BookingMessage {
  name: string
  service: string
  day: string
  time: string
  note: string
}

/** The text the visitor sends on WhatsApp, in their language. */
export const buildMessage = ({ name, service, day, time, note }: BookingMessage, copy: Dictionary['booking']['message']): string =>
  [
    copy.greeting,
    '',
    `${copy.name}: ${name}`,
    `${copy.service}: ${service}`,
    `${copy.day}: ${day}`,
    `${copy.time}: ${time}`,
    ...note ? [`${copy.note}: ${note}`] : []
  ].join('\n')

export const getWhatsAppUrl = (message: string): string =>
  `https://wa.me/${business.whatsAppNumber}?text=${encodeURIComponent(message)}`
