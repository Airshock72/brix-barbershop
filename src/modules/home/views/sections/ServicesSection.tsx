import { useState } from 'react'
import { ArrowUpRightIcon, ClockIcon } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import FloatingTools, { type FloatingTool } from 'src/core/components/Ambient/FloatingTools.tsx'
import AppImage from 'src/core/components/Images/AppImage.tsx'
import SectionHeading from 'src/core/components/Typography/SectionHeading.tsx'
import { format } from 'src/core/i18n'
import { business } from 'src/data/business.ts'
import { services } from 'src/data/services.ts'
import useLocale from 'src/hooks/useLocale.ts'
import { selectService } from 'src/modules/home/store/bookingStore.ts'

const TOOLS: Array<FloatingTool> = [
  { tool: 'scissors', className: 'top-[14%] right-[1.5%] w-14 max-xl:hidden', rotation: 160, parallax: 180 },
  { tool: 'clipper', className: 'bottom-[18%] left-[1%] w-14 max-xl:hidden', rotation: -18, parallax: -140 }
]

/** Corner marks around the preview, like the hero photo. */
const BRACKETS = ['top-0 left-0 border-t-2 border-l-2', 'top-0 right-0 border-t-2 border-r-2', 'bottom-0 left-0 border-b-2 border-l-2', 'bottom-0 right-0 border-b-2 border-r-2']

/**
 * A price menu. On large screens a sticky photo sits in its own column beside the list and follows the hovered
 * or focused service, so it never covers the text. Phones get the list alone.
 */
const ServicesSection = () => {
  const { t, to, locale } = useLocale()
  const navigate = useNavigate()
  const [active, setActive] = useState(services[0].slug)
  const activeService = services.find(({ slug }) => slug === active) ?? services[0]

  const book = (slug: string) => {
    selectService(slug)
    navigate(to('/#booking'))
  }

  const getPrice = (price: number, isFrom?: boolean) => isFrom ? format(t.services.priceFrom, { price: `${price} ₾` }) : `${price} ₾`

  return (
    <section id='services' aria-labelledby='services-title' className='relative section-y'>
      <FloatingTools tools={TOOLS} />
      <div className='container-page relative'>
        <div className='flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between'>
          <SectionHeading id='services-title' index='02' eyebrow={t.services.eyebrow} title={t.services.title} description={t.services.description} />
          <p data-reveal className='max-w-xs text-caption text-ink-muted lg:text-right'>
            {format(t.services.note, { reports: business.priceRange.reports, min: business.priceRange.min, max: business.priceRange.max })}
          </p>
        </div>

        <div className='mt-14 grid gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-8'>
          <ul data-reveal-group className='border-t border-line lg:col-span-8'>
            {services.map(({ slug, name, text, duration, price, isFrom }, index) => (
              <li
                key={slug}
                onPointerEnter={() => setActive(slug)}
                onFocus={() => setActive(slug)}
                data-active={slug === active}
                className='group relative border-b border-line'
              >
                {/* The whole row books this service. */}
                <button
                  type='button'
                  onClick={() => book(slug)}
                  aria-label={`${name[locale]}, ${getPrice(price, isFrom)}. ${t.services.book}`}
                  className='grid w-full cursor-pointer grid-cols-[2rem_1fr_auto] items-baseline gap-x-4 gap-y-2 py-6 text-left md:grid-cols-[3rem_1fr_auto_auto] md:gap-x-8 md:py-7'
                >
                  <span className='font-display text-sm font-bold text-neon tabular-nums'>{String(index + 1).padStart(2, '0')}</span>
                  <span>
                    <span className='block font-display-tight text-card text-heading transition-[color,translate] duration-500 ease-premium group-hover:translate-x-2 group-data-[active=true]:lg:text-neon md:text-[clamp(1.5rem,1.1rem+1vw,2.25rem)]'>
                      {name[locale]}
                    </span>
                    <span className='mt-1.5 block text-button text-ink-muted'>{text[locale]}</span>
                  </span>
                  <span className='col-start-2 row-start-2 inline-flex items-center gap-1.5 text-caption whitespace-nowrap text-ink-muted tabular-nums md:col-start-3 md:row-start-1'>
                    <ClockIcon size={14} strokeWidth={1.6} />
                    {format(t.services.minutes, { value: duration })}
                  </span>
                  <span className='col-start-3 row-start-1 flex items-center gap-3 font-display text-2xl font-bold whitespace-nowrap text-heading tabular-nums [font-stretch:85%] md:col-start-4 md:text-3xl'>
                    {getPrice(price, isFrom)}
                    <ArrowUpRightIcon size={20} strokeWidth={1.6} className='arrow-icon text-ink-muted transition-colors group-hover:text-neon max-md:hidden' />
                  </span>
                </button>
                <span aria-hidden='true' className='neon-line absolute right-0 -bottom-px left-0 h-px origin-left scale-x-0 transition-transform duration-700 ease-premium group-hover:scale-x-100 group-focus-within:scale-x-100' />
              </li>
            ))}
          </ul>

          <div aria-hidden='true' className='hidden lg:col-span-4 lg:block'>
            <div data-reveal='right' className='sticky top-28'>
              <div className='relative p-3'>
                {BRACKETS.map(position => <span key={position} className={`absolute size-5 border-neon ${position}`} />)}
                <div className='relative aspect-4/5 overflow-hidden rounded-lg bg-surface-soft'>
                  {services.map(({ slug, image }) => (
                    <div
                      key={slug}
                      className={`image-frame absolute inset-0 rounded-none transition-[opacity,scale,filter] duration-700 ease-premium ${slug === active ? 'scale-100 opacity-100 blur-0' : 'scale-110 opacity-0 blur-sm'}`}
                    >
                      <AppImage image={image} sizes='(min-width: 1360px) 400px, 30vw' isDecorative />
                    </div>
                  ))}
                </div>
              </div>
              <div className='mt-4 flex items-baseline justify-between gap-4 border-t border-line pt-4'>
                <p key={active} className='font-display-tight text-xl text-heading animate-[rail-in_0.5s_var(--ease-premium)]'>{activeService.name[locale]}</p>
                <p className='font-display text-xl font-bold text-neon tabular-nums [font-stretch:85%]'>{getPrice(activeService.price, activeService.isFrom)}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ServicesSection
