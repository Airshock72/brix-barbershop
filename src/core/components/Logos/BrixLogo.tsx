import CrownIcon from 'src/core/components/Icons/CrownIcon.tsx'

interface BrixLogoProps {
  className?: string
  /** Shows "Barbershop" beside the wordmark. */
  hasLabel?: boolean
}

/** The wordmark: the crown from the sign over a condensed BRIX, with an X that glows like neon. */
const BrixLogo = ({ className = '', hasLabel = true }: BrixLogoProps) => (
  <span className={`inline-flex items-center gap-3 text-heading ${className}`}>
    <span className='relative pt-2 font-display text-[1.75rem] leading-none font-black tracking-[0.04em] [font-stretch:75%]'>
      <CrownIcon className='absolute -top-1.5 left-[0.55em] w-[0.62em] -rotate-12 text-neon drop-shadow-[0_0_4px_var(--color-neon)]' />
      BRI<span className='neon-text'>X</span>
    </span>
    {hasLabel && (
      <span className='border-l border-line-strong pl-3 text-[0.625rem] leading-tight font-semibold tracking-[0.3em] text-ink-muted uppercase'>
        Barber<br />shop
      </span>
    )}
  </span>
)

export default BrixLogo
