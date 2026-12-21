import { type KeyboardEvent, type ReactNode, useRef } from 'react'

interface ChipOption {
  value: string
  label: ReactNode
  /** Spoken instead of the visual label, when that is split over lines. */
  ariaLabel?: string
}

interface ChipGroupProps {
  id: string
  labelledBy: string
  options: Array<ChipOption>
  value: string
  onChange: (value: string) => void
  isInvalid?: boolean
  describedBy?: string
  className?: string
}

/** A radio group drawn as chips. Arrow keys move between them, as in a native radio group. */
const ChipGroup = ({ id, labelledBy, options, value, onChange, isInvalid, describedBy, className = '' }: ChipGroupProps) => {
  const groupRef = useRef<HTMLDivElement>(null)
  const selectedIndex = options.findIndex(option => option.value === value)
  // The selected chip, or the first one, is the single tab stop.
  const focusIndex = selectedIndex === -1 ? 0 : selectedIndex

  const onKeyDown = (event: KeyboardEvent, index: number) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key]
    if (!step) return
    event.preventDefault()
    const next = (index + step + options.length) % options.length
    onChange(options[next].value)
    groupRef.current?.querySelectorAll<HTMLButtonElement>('[role="radio"]')[next]?.focus()
  }

  return (
    <div
      ref={groupRef}
      id={id}
      role='radiogroup'
      aria-labelledby={labelledBy}
      aria-invalid={isInvalid || undefined}
      aria-describedby={describedBy}
      tabIndex={-1}
      className={`flex gap-2 outline-none ${className}`}
    >
      {options.map((option, index) => (
        <button
          key={option.value}
          type='button'
          role='radio'
          aria-checked={option.value === value}
          aria-label={option.ariaLabel}
          tabIndex={index === focusIndex ? 0 : -1}
          onClick={() => onChange(option.value)}
          onKeyDown={event => onKeyDown(event, index)}
          className='chip'
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}

export default ChipGroup
