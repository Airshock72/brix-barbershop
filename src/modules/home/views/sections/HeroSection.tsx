import { MapPinIcon } from 'lucide-react'
import AppButton from 'src/core/components/Buttons/AppButton.tsx'
import ExternalLink from 'src/core/components/Buttons/ExternalLink.tsx'
import FloatingTools, { type FloatingTool } from 'src/core/components/Ambient/FloatingTools.tsx'
import { WhatsAppIcon } from 'src/core/components/Icons/BrandIcons.tsx'
import AppImage from 'src/core/components/Images/AppImage.tsx'
import HexLights from 'src/core/components/Ambient/HexLights.tsx'
import { format } from 'src/core/i18n'
import { business } from 'src/data/business.ts'
import useLocale from 'src/hooks/useLocale.ts'
import useOpenStatus from 'src/hooks/useOpenStatus.ts'
import useHeroAnimation from 'src/modules/home/hooks/useHeroAnimation.ts'

const TOOLS: Array<FloatingTool> = [
  { tool: 'scissors', className: 'top-[18%] left-[1.5%] w-14 max-xl:hidden', rotation: -24, parallax: 140, isNeon: true },
  { tool: 'comb', className: 'bottom-[7%] left-[47%] w-16 max-2xl:hidden', rotation: 12, parallax: -120 }
]

/** Corner marks around the photo, like a viewfinder. */
const BRACKETS = [
  'top-0 left-0 border-t-2 border-l-2',
  'top-0 right-0 border-t-2 border-r-2',
  'bottom-0 left-0 border-b-2 border-l-2',
  'bottom-0 right-0 border-b-2 border-r-2'
]

/** One screen high, with the floating header over it. It only grows when the text does not fit. */
const HeroSection = () => {
  const { t, to, locale } = useLocale()
  const ref = useHeroAnimation()
  const { isOpen, time } = useOpenStatus()

  return (
    <section ref={ref} id='home' aria-labelledby='hero-title' className='relative flex min-h-dvh overflow-hidden'>
      {/* The LED ceiling of the shop, as a cluster of light tubes behind the photo. */}
      <div data-parallax='90' className='pointer-events-none absolute top-[6%] -right-[34%] w-[110vw] opacity-30 sm:-right-[12%] sm:w-[70vw] lg:top-[9%] lg:-right-[6%] lg:w-[58vw] lg:max-w-[980px] lg:opacity-55'>
        <HexLights />
      </div>
      <div aria-hidden='true' className='absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-background to-transparent' />
      <FloatingTools tools={TOOLS} />

      <div className='container-page relative grid w-full gap-10 pt-[calc(var(--header-space)+24px)] pb-16 lg:grid-cols-12 lg:items-center lg:gap-8 lg:pb-20'>
        <div className='hero-content lg:col-span-7'>
          <p className='hero-eyebrow eyebrow'>{t.hero.eyebrow}</p>
          <h1 id='hero-title' className='mt-7 text-[min(var(--text-hero),12.5dvh)] leading-(--text-hero--line-height)'>
            {t.hero.titleLines.map((line, index) => (
              <span key={line} className={`hero-title-line block ${index === 1 ? 'text-neon' : ''}`}>{line} </span>
            ))}
          </h1>
          <p className='hero-description mt-7 max-w-lg text-lead text-ink-muted'>{t.hero.description}</p>

          <div className='hero-actions mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap'>
            <AppButton href={to('/#booking')}>
              <WhatsAppIcon size={18} />
              {t.actions.book}
            </AppButton>
            <AppButton href={to('/#services')} variant='secondary'>{t.actions.services}</AppButton>
          </div>

          <div className='hero-meta mt-10 flex flex-col gap-3 text-button sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-8'>
            <p className='inline-flex items-center gap-3 font-medium text-heading'>
              <span className={`neon-dot ${isOpen ? 'is-open' : ''}`} />
              {format(isOpen ? t.status.open : t.status.closed, { time })}
            </p>
            <ExternalLink href={business.directionsUrl} className='inline-flex min-h-11 items-center gap-2.5 text-ink-muted transition-colors hover:text-heading'>
              <MapPinIcon size={17} strokeWidth={1.6} className='shrink-0 text-neon' />
              {business.addressShort[locale]}
            </ExternalLink>
          </div>
        </div>

        <div className='hero-photo relative lg:col-span-5'>
          <div className='relative p-3 md:p-4'>
            {BRACKETS.map(position => (
              <span key={position} aria-hidden='true' className={`hero-bracket absolute size-6 border-neon ${position}`} />
            ))}
            <div className='hero-image image-frame aspect-4/3 sm:aspect-16/10 lg:aspect-4/5'>
              <AppImage image='hero' sizes='(min-width: 1360px) 520px, (min-width: 1024px) 40vw, 100vw' isPriority />
            </div>
          </div>
        </div>
      </div>

      <div className='hero-scroll absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 text-ink-muted lg:flex'>
        <span className='text-[0.6875rem] font-semibold tracking-[0.3em] uppercase'>{t.hero.scroll}</span>
        <span className='relative h-12 w-px bg-line'>
          <span className='hero-scroll-line absolute inset-0 bg-neon' />
        </span>
      </div>
    </section>
  )
}

export default HeroSection
