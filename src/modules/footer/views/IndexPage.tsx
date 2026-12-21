import { MapPinIcon } from 'lucide-react'
import { Link } from 'react-router-dom'
import { gsap } from 'gsap'
import ExternalLink from 'src/core/components/Buttons/ExternalLink.tsx'
import StockPhotoNote from 'src/core/components/Decor/StockPhotoNote.tsx'
import { FacebookIcon, LinkedInIcon, WhatsAppIcon } from 'src/core/components/Icons/BrandIcons.tsx'
import BrixLogo from 'src/core/components/Logos/BrixLogo.tsx'
import { format } from 'src/core/i18n'
import { business } from 'src/data/business.ts'
import useGsap, { type GsapScope } from 'src/hooks/useGsap.ts'
import useLocale from 'src/hooks/useLocale.ts'
import useScrollReveal from 'src/hooks/useScrollReveal.ts'

const AUTHOR_LINKEDIN = 'https://www.linkedin.com/in/gela-lomidze-b11b44206/'
const LINK = 'inline-flex min-h-11 items-center py-1 text-button text-ink-muted transition-colors hover:text-heading md:min-h-9'
const TITLE = 'mb-4 text-eyebrow font-semibold tracking-[0.24em] text-heading uppercase [&:lang(ka)]:tracking-wider'

/** The giant wordmark rises letter by letter as the footer comes into view. */
const animateWordmark = ({ scope }: GsapScope) => {
  gsap.from('.footer-letter', {
    yPercent: 100,
    duration: 1.2,
    stagger: 0.08,
    ease: 'expo.out',
    scrollTrigger: { trigger: scope, start: 'top 95%', once: true }
  })
}

const AppFooter = () => {
  const { t, to, locale } = useLocale()
  const revealRef = useScrollReveal<HTMLDivElement>()
  const wordmarkRef = useGsap<HTMLDivElement>(animateWordmark)

  const navItems = (['about', 'services', 'process', 'gallery', 'reviews', 'booking', 'contact'] as const)
    .map(id => ({ label: t.nav[id], path: to(`/#${id}`) }))

  return (
    <footer className='relative z-1 overflow-hidden border-t border-line'>
      <div ref={revealRef} className='container-page pt-18 md:pt-24'>
        <div data-reveal-group className='grid gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-8'>
          <div className='lg:col-span-4'>
            <BrixLogo />
            <p className='mt-6 max-w-72 text-button leading-relaxed text-ink-muted'>{t.footer.tagline}</p>
            <div className='mt-6 flex gap-3'>
              <ExternalLink href={`https://wa.me/${business.whatsAppNumber}`} label='WhatsApp' className='social-link'><WhatsAppIcon size={18} /></ExternalLink>
              <ExternalLink href={business.facebookUrl} label='Facebook' className='social-link'><FacebookIcon size={18} /></ExternalLink>
              <ExternalLink href={business.googleMapsUrl} label='Google Maps' className='social-link'><MapPinIcon size={18} strokeWidth={1.6} /></ExternalLink>
            </div>
          </div>

          <nav aria-labelledby='footer-nav' className='lg:col-span-3 lg:col-start-6'>
            <h2 id='footer-nav' className={TITLE}>{t.footer.navigation}</h2>
            <ul className='grid grid-cols-2 gap-x-6'>
              {navItems.map(({ label, path }) => (
                <li key={path}><Link to={path} className={LINK}>{label}</Link></li>
              ))}
            </ul>
          </nav>

          <div className='lg:col-span-4'>
            <h2 className={TITLE}>{t.footer.contact}</h2>
            <a href={business.phoneHref} className={`${LINK} text-heading! font-display text-xl font-bold tracking-wide [font-stretch:85%]`}>{business.phone}</a>
            <address className='py-1.5 text-button leading-relaxed not-italic text-ink-muted'>{business.address[locale]}</address>
            <p className='py-1.5 text-button text-ink-muted'>
              {format(t.contact.hoursValue, { opens: business.hours.opens, closes: business.hours.closes })}
            </p>
          </div>
        </div>

        {business.isDemo && (
          <p className='mt-14 rounded-sm border border-dashed border-line-strong px-5 py-3 text-center text-caption text-ink-muted'>{t.footer.demo}</p>
        )}
      </div>

      {/* Decorative: the brand name is already in the logo above. */}
      <div ref={wordmarkRef} aria-hidden='true' className='footer-wordmark pointer-events-none mt-10 overflow-hidden select-none'>
        <div className='flex justify-center font-display text-[30vw] leading-[0.78] font-black [font-stretch:68%] md:text-[26vw]'>
          {['B', 'R', 'I', 'X'].map(letter => (
            <span key={letter} className={`footer-letter inline-block ${letter === 'X' ? 'neon-outline' : 'outline-text'}`}>{letter}</span>
          ))}
        </div>
      </div>

      <div className='relative border-t border-line bg-(--color-background)'>
        <div className='container-page flex flex-col gap-4 py-6 pr-20 text-caption text-ink-muted md:flex-row md:items-center md:justify-between md:gap-8 xl:pr-28'>
          <div>
            <p>© {new Date().getFullYear()} {business.name}. {t.footer.rights}</p>
            <StockPhotoNote className='mt-1' />
          </div>
          <p className='flex flex-wrap items-center gap-x-2 gap-y-1'>
            <span>{t.footer.madeBy}</span>
            <ExternalLink href={AUTHOR_LINKEDIN} className='group inline-flex min-h-11 items-center gap-2 font-semibold text-heading transition-colors hover:text-neon md:min-h-0'>
              {t.footer.author}
              <LinkedInIcon size={16} className='transition-[filter] group-hover:drop-shadow-[0_0_6px_var(--color-neon)]' />
              <span className='sr-only'>{t.footer.linkedIn}</span>
            </ExternalLink>
          </p>
        </div>
      </div>
    </footer>
  )
}

export default AppFooter
