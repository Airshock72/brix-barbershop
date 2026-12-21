import { type FormEvent, useMemo, useState } from 'react'
import { getUpcomingDays } from 'src/core/helpers/time.ts'
import { services } from 'src/data/services.ts'
import useLocale from 'src/hooks/useLocale.ts'
import { buildMessage, DAYS_AHEAD, formatFullDate, getTimeSlots, getWhatsAppUrl } from 'src/modules/home/helpers/booking.ts'
import { useSelectedService } from 'src/modules/home/store/bookingStore.ts'

type Field = 'name' | 'service' | 'time'

export type BookingErrors = Partial<Record<Field, string>>

const useBookingForm = () => {
  const { t, locale } = useLocale()
  const preselected = useSelectedService()

  const days = useMemo(() => getUpcomingDays(DAYS_AHEAD), [])
  const [name, setName] = useState('')
  const [service, setService] = useState(preselected)
  // Today can run out of times: then the form starts on tomorrow.
  const [dayIndex, setDayIndex] = useState(() => getTimeSlots(true).length > 0 ? 0 : 1)
  const [time, setTime] = useState('')
  const [note, setNote] = useState('')
  const [errors, setErrors] = useState<BookingErrors>({})
  const [message, setMessage] = useState<string | null>(null)

  const slots = useMemo(() => getTimeSlots(dayIndex === 0), [dayIndex])

  // A click on a row in the services menu picks that service here. Adjusted during render, as React recommends.
  const [lastPreselected, setLastPreselected] = useState(preselected)
  if (preselected !== lastPreselected) {
    setLastPreselected(preselected)
    setService(preselected)
    setErrors(current => ({ ...current, service: undefined }))
  }

  const chooseDay = (index: number) => {
    setDayIndex(index)
    // The chosen time may not exist on the new day.
    if (!getTimeSlots(index === 0).includes(time)) setTime('')
  }

  const validate = (): BookingErrors => ({
    ...!name.trim() && { name: t.booking.errors.name },
    ...!service && { service: t.booking.errors.service },
    ...!time && { time: t.booking.errors.time }
  })

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const found = validate()
    setErrors(found)
    const firstInvalid = (['name', 'service', 'time'] as const).find(field => found[field])
    if (firstInvalid) {
      document.getElementById(`booking-${firstInvalid}`)?.focus()
      return
    }

    const text = buildMessage({
      name: name.trim(),
      service: services.find(({ slug }) => slug === service)?.name[locale] ?? service,
      day: formatFullDate(days[dayIndex], locale),
      time,
      note: note.trim()
    }, t.booking.message)

    setMessage(text)
    window.open(getWhatsAppUrl(text), '_blank', 'noopener,noreferrer')
  }

  const reset = () => {
    setName('')
    setTime('')
    setNote('')
    setErrors({})
    setMessage(null)
  }

  return {
    days, slots,
    name, setName: (value: string) => { setName(value); setErrors(current => ({ ...current, name: undefined })) },
    service, setService: (value: string) => { setService(value); setErrors(current => ({ ...current, service: undefined })) },
    dayIndex, chooseDay,
    time, setTime: (value: string) => { setTime(value); setErrors(current => ({ ...current, time: undefined })) },
    note, setNote,
    errors, message, onSubmit, reset
  }
}

export default useBookingForm
