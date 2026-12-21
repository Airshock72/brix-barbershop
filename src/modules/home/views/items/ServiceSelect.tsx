import { type KeyboardEvent, useEffect, useRef, useState } from 'react'
import { CheckIcon, ChevronDownIcon } from 'lucide-react'
import { gsap } from 'gsap'
import { format } from 'src/core/i18n'
import { services } from 'src/data/services.ts'
import useLocale from 'src/hooks/useLocale.ts'

interface ServiceSelectProps {
  id: string
  value: string
  onChange: (slug: string) => void
  placeholder: string
  isInvalid: boolean
  describedBy?: string
  labelledBy: string
}

/** A select-only combobox (WAI-ARIA pattern) that matches the site, with keyboard support. */
const ServiceSelect = ({ id, value, onChange, placeholder, isInvalid, describedBy, labelledBy }: ServiceSelectProps) => {
  const { t, locale } = useLocale()
  const [isOpen, setIsOpen] = useState(false)
  const [active, setActive] = useState(0)
  const rootRef = useRef<HTMLDivElement>(null)
  const listRef = useRef<HTMLUListElement>(null)
  const selected = services.find(({ slug }) => slug === value)

  const open = () => {
    setActive(Math.max(0, services.findIndex(({ slug }) => slug === value)))
    setIsOpen(true)
  }

  const choose = (index: number) => {
    onChange(services[index].slug)
    setIsOpen(false)
  }

  useEffect(() => {
    if (!isOpen) return
    const onPointerDown = ({ target }: PointerEvent) => {
      if (!rootRef.current?.contains(target as Node)) setIsOpen(false)
    }
    document.addEventListener('pointerdown', onPointerDown)

    const list = listRef.current
    if (list && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.fromTo(list, { opacity: 0, y: -8, scaleY: 0.96 }, { opacity: 1, y: 0, scaleY: 1, duration: 0.3, ease: 'power3.out' })
    }
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [isOpen])

  // Keep the highlighted option in view.
  useEffect(() => {
    if (isOpen) listRef.current?.children[active]?.scrollIntoView({ block: 'nearest' })
  }, [active, isOpen])

  const onKeyDown = (event: KeyboardEvent) => {
    const keys: Record<string, () => void> = {
      ArrowDown: () => isOpen ? setActive(index => Math.min(services.length - 1, index + 1)) : open(),
      ArrowUp: () => isOpen ? setActive(index => Math.max(0, index - 1)) : open(),
      Home: () => isOpen && setActive(0),
      End: () => isOpen && setActive(services.length - 1),
      Enter: () => isOpen ? choose(active) : open(),
      ' ': () => isOpen ? choose(active) : open(),
      Escape: () => setIsOpen(false),
      Tab: () => setIsOpen(false)
    }
    const action = keys[event.key]
    if (!action) return
    if (event.key !== 'Tab') event.preventDefault()
    action()
  }

  return (
    <div ref={rootRef} className='relative'>
      <button
        type='button'
        id={id}
        role='combobox'
        aria-haspopup='listbox'
        aria-expanded={isOpen}
        aria-controls={`${id}-list`}
        aria-labelledby={`${labelledBy} ${id}`}
        aria-activedescendant={isOpen ? `${id}-option-${active}` : undefined}
        aria-invalid={isInvalid}
        aria-describedby={describedBy}
        onClick={() => isOpen ? setIsOpen(false) : open()}
        onKeyDown={onKeyDown}
        className='form-control cursor-pointer'
      >
        <span className={selected ? 'text-heading' : 'text-ink-muted'}>{selected ? selected.name[locale] : placeholder}</span>
        <ChevronDownIcon size={18} strokeWidth={1.6} className={`shrink-0 text-ink-muted transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <ul ref={listRef} id={`${id}-list`} role='listbox' aria-labelledby={labelledBy} tabIndex={-1} className='form-popup'>
          {services.map(({ slug, name, price, duration }, index) => (
            <li
              key={slug}
              id={`${id}-option-${index}`}
              role='option'
              aria-selected={slug === value}
              data-active={index === active}
              onPointerEnter={() => setActive(index)}
              onClick={() => choose(index)}
              className='select-option'
            >
              <span className='flex items-center gap-2'>
                <CheckIcon size={16} strokeWidth={2} className={slug === value ? 'opacity-100' : 'opacity-0'} />
                {name[locale]}
              </span>
              <span className='text-caption text-ink-muted tabular-nums'>
                {format(t.services.minutes, { value: duration })} · {price} ₾
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default ServiceSelect
