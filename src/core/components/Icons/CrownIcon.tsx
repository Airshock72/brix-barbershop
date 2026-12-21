interface CrownIconProps {
  className?: string
}

/** The crown from the shop's sign. */
const CrownIcon = ({ className }: CrownIconProps) => (
  <svg viewBox='0 0 24 16' fill='none' stroke='currentColor' strokeWidth={1.6} strokeLinejoin='round' strokeLinecap='round' aria-hidden='true' className={className}>
    <path d='M2.5 12.5 1.5 3.5l5.5 4.5L12 1.5l5 6.5 5.5-4.5-1 9Z' />
    <path d='M3 15h18' />
  </svg>
)

export default CrownIcon
