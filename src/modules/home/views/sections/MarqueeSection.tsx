import { Fragment } from 'react'
import { ScissorsIcon } from 'src/core/components/Icons/ToolIcons.tsx'
import { services } from 'src/data/services.ts'
import useLocale from 'src/hooks/useLocale.ts'
import useMarqueeAnimation from 'src/modules/home/hooks/useMarqueeAnimation.ts'

interface BandProps {
  items: Array<string>
  className: string
  isReverse?: boolean
  isOutline?: boolean
}

const Band = ({ items, className, isReverse = false, isOutline = false }: BandProps) => (
  <div className={`marquee py-4 md:py-5 ${className}`}>
    <div className='marquee-track' data-direction={isReverse ? 'reverse' : undefined}>
      {[0, 1].map(copy => (
        <div key={copy} className='marquee-group'>
          {items.map(item => (
            <Fragment key={item}>
              <span className={`marquee-item ${isOutline ? 'outline-text' : ''}`}>{item}</span>
              <ScissorsIcon className={`size-7 shrink-0 rotate-90 md:size-9 ${isOutline ? 'text-neon' : ''}`} strokeWidth={2} />
            </Fragment>
          ))}
        </div>
      ))}
    </div>
  </div>
)

/** Two slanted bands of service names, running against each other. Decorative: the menu below lists them. */
const MarqueeSection = () => {
  const { locale } = useLocale()
  const ref = useMarqueeAnimation()
  const names = services.map(({ name }) => name[locale])

  return (
    <div ref={ref} aria-hidden='true' className='marquee-wrap relative py-10 md:py-16'>
      <div className='-mx-[5vw] -rotate-2'>
        <Band items={names} className='marquee-neon' />
      </div>
      <div className='-mx-[5vw] -mt-3 rotate-1'>
        <Band items={[...names].reverse()} className='' isReverse isOutline />
      </div>
    </div>
  )
}

export default MarqueeSection
