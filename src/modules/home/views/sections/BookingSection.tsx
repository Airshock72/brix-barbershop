import { useEffect, useRef } from 'react'
import { ArrowUpRightIcon, CheckIcon, RotateCcwIcon } from 'lucide-react'
import { gsap } from 'gsap'
import FloatingTools, { type FloatingTool } from 'src/core/components/Ambient/FloatingTools.tsx'
import ExternalLink from 'src/core/components/Buttons/ExternalLink.tsx'
import { WhatsAppIcon } from 'src/core/components/Icons/BrandIcons.tsx'
import SectionHeading from 'src/core/components/Typography/SectionHeading.tsx'
import { format } from 'src/core/i18n'
import { business } from 'src/data/business.ts'
import useLocale from 'src/hooks/useLocale.ts'
import { formatDay, formatWeekday, getWhatsAppUrl } from 'src/modules/home/helpers/booking.ts'
import useBookingForm from 'src/modules/home/hooks/useBookingForm.ts'
import ChipGroup from 'src/modules/home/views/items/ChipGroup.tsx'
import ServiceSelect from 'src/modules/home/views/items/ServiceSelect.tsx'

const TOOLS: Array<FloatingTool> = [
  { tool: 'clipper', className: 'top-[20%] right-[1.5%] w-12 max-xl:hidden', rotation: 14, parallax: -150, isNeon: true },
  { tool: 'scissors', className: 'bottom-[14%] left-[1.5%] w-14 max-xl:hidden', rotation: -150, parallax: 130 }
]

const errorId = (field: string) => `booking-${field}-error`

const BookingSection = () => {
  const { t, locale } = useLocale()
  const form = useBookingForm()
  const successRef = useRef<HTMLDivElement>(null)

  // The success panel takes focus, so screen readers announce it, and draws its check.
  useEffect(() => {
    const panel = successRef.current
    if (!form.message || !panel) return
    panel.focus()
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const context = gsap.context(() => {
      gsap.from(panel, { opacity: 0, y: 20, duration: 0.6, ease: 'power3.out' })
      gsap.from('.success-badge', { scale: 0, rotation: -90, duration: 0.7, ease: 'back.out(2)', delay: 0.1 })
    }, panel)
    return () => context.revert()
  }, [form.message])

  const dayOptions = form.days.map((date, index) => {
    const weekday = index === 0 ? t.booking.today : index === 1 ? t.booking.tomorrow : formatWeekday(date, locale)
    const day = formatDay(date, locale)
    return {
      value: String(index),
      ariaLabel: `${weekday}, ${day}`,
      label: (
        <>
          <span className='text-[0.6875rem] font-semibold tracking-wider text-ink-muted uppercase'>{weekday}</span>
          <span className='mt-0.5 font-semibold'>{day}</span>
        </>
      )
    }
  })

  return (
    <section id='booking' aria-labelledby='booking-title' className='relative section-y'>
      <FloatingTools tools={TOOLS} />
      <div className='container-page relative grid gap-14 lg:grid-cols-12 lg:gap-8'>
        <div className='lg:col-span-5'>
          <SectionHeading id='booking-title' index='06' eyebrow={t.booking.eyebrow} title={t.booking.title} description={t.booking.description} />

          <div data-reveal className='panel mt-10 p-6 md:p-8'>
            <p className='text-button text-ink-muted'>{t.booking.direct}</p>
            <ExternalLink href={`https://wa.me/${business.whatsAppNumber}`} className='group mt-3 flex items-center justify-between gap-4'>
              <span className='flex items-center gap-4'>
                <span className='grid size-12 place-items-center rounded-full border border-line text-neon transition-shadow duration-500 group-hover:shadow-(--neon-glow-soft)'>
                  <WhatsAppIcon size={22} />
                </span>
                <span className='font-display text-2xl font-bold text-heading tabular-nums [font-stretch:85%] md:text-3xl'>{business.phone}</span>
              </span>
              <ArrowUpRightIcon size={22} strokeWidth={1.5} className='arrow-icon text-ink-muted group-hover:text-neon' />
            </ExternalLink>
            <div className='hairline my-6' />
            <p className='text-caption text-ink-muted'>
              {t.contact.hours}: {format(t.contact.hoursValue, { opens: business.hours.opens, closes: business.hours.closes })}
            </p>
          </div>
        </div>

        <div data-reveal='right' className='lg:col-span-6 lg:col-start-7'>
          <div className='panel relative overflow-hidden p-6 md:p-10'>
            <span aria-hidden='true' className='neon-line absolute inset-x-0 top-0 h-px' />

            {form.message
              ? (
                <div ref={successRef} tabIndex={-1} role='status' className='outline-none'>
                  <span className='success-badge grid size-14 place-items-center rounded-full border border-neon text-neon shadow-(--neon-glow-soft)'>
                    <CheckIcon size={26} strokeWidth={2} />
                  </span>
                  <h3 className='mt-6 text-card uppercase'>{t.booking.successTitle}</h3>
                  <p className='mt-3 text-ink-muted'>{t.booking.successSent}</p>
                  <p className='mt-6 form-label'>{t.booking.preview}</p>
                  <pre className='rounded-md border border-line bg-(--field) p-5 font-body text-button leading-relaxed whitespace-pre-wrap text-ink'>{form.message}</pre>
                  <div className='mt-8 flex flex-col gap-3 sm:flex-row'>
                    {/* For when the browser blocked the new tab. */}
                    <ExternalLink href={getWhatsAppUrl(form.message)} className='app-btn app-btn-primary'>
                      <WhatsAppIcon size={18} />
                      {t.booking.openAgain}
                    </ExternalLink>
                    <button type='button' onClick={form.reset} className='app-btn app-btn-secondary'>
                      <RotateCcwIcon size={16} strokeWidth={1.8} />
                      {t.booking.again}
                    </button>
                  </div>
                </div>
              )
              : (
                <form noValidate onSubmit={form.onSubmit} className='flex flex-col gap-7'>
                  <div>
                    <label htmlFor='booking-name' className='form-label'>{t.booking.name}</label>
                    <input
                      id='booking-name'
                      type='text'
                      autoComplete='given-name'
                      value={form.name}
                      onChange={({ target }) => form.setName(target.value)}
                      placeholder={t.booking.namePlaceholder}
                      aria-invalid={Boolean(form.errors.name)}
                      aria-describedby={form.errors.name ? errorId('name') : undefined}
                      className='form-control'
                    />
                    {form.errors.name && <p id={errorId('name')} className='form-error'>{form.errors.name}</p>}
                  </div>

                  <div>
                    <span id='booking-service-label' className='form-label'>{t.booking.service}</span>
                    <ServiceSelect
                      id='booking-service'
                      labelledBy='booking-service-label'
                      value={form.service}
                      onChange={form.setService}
                      placeholder={t.booking.servicePlaceholder}
                      isInvalid={Boolean(form.errors.service)}
                      describedBy={form.errors.service ? errorId('service') : undefined}
                    />
                    {form.errors.service && <p id={errorId('service')} className='form-error'>{form.errors.service}</p>}
                  </div>

                  <div>
                    <span id='booking-day-label' className='form-label'>{t.booking.day}</span>
                    <ChipGroup
                      id='booking-day'
                      labelledBy='booking-day-label'
                      options={dayOptions}
                      value={String(form.dayIndex)}
                      onChange={value => form.chooseDay(Number(value))}
                      className='-mx-1 overflow-x-auto px-1 pb-1 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-7 sm:overflow-visible sm:px-0 [&>.chip]:min-w-16 sm:[&>.chip]:min-w-0 sm:[&>.chip]:px-1'
                    />
                  </div>

                  <div>
                    <span id='booking-time-label' className='form-label'>{t.booking.time}</span>
                    {form.slots.length > 0
                      ? (
                        <ChipGroup
                          id='booking-time'
                          labelledBy='booking-time-label'
                          options={form.slots.map(slot => ({ value: slot, label: slot }))}
                          value={form.time}
                          onChange={form.setTime}
                          isInvalid={Boolean(form.errors.time)}
                          describedBy={form.errors.time ? errorId('time') : undefined}
                          className='flex-wrap'
                        />
                      )
                      : <p className='text-button text-ink-muted'>{t.booking.noTimes}</p>}
                    {form.errors.time && <p id={errorId('time')} className='form-error'>{form.errors.time}</p>}
                  </div>

                  <div>
                    <label htmlFor='booking-note' className='form-label'>
                      {t.booking.note}
                      <span className='font-normal tracking-normal normal-case'>({t.booking.optional})</span>
                    </label>
                    <textarea
                      id='booking-note'
                      rows={3}
                      maxLength={400}
                      value={form.note}
                      onChange={({ target }) => form.setNote(target.value)}
                      placeholder={t.booking.notePlaceholder}
                      className='form-control'
                    />
                  </div>

                  <button type='submit' className='app-btn app-btn-primary w-full'>
                    <WhatsAppIcon size={18} />
                    {t.booking.submit}
                  </button>
                </form>
              )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default BookingSection
