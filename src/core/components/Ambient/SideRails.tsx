import { useEffect, useRef } from 'react'
import { MapPinIcon } from 'lucide-react'
import ExternalLink from 'src/core/components/Buttons/ExternalLink.tsx'
import { FacebookIcon, WhatsAppIcon } from 'src/core/components/Icons/BrandIcons.tsx'
import { business } from 'src/data/business.ts'
import useActiveSection, { SECTION_IDS } from 'src/hooks/useActiveSection.ts'
import useLocale from 'src/hooks/useLocale.ts'

/**
 * Fixed rails in the side padding of wide screens.
 * Left: the current section and how far down the page you are. Right: the barber pole and the social links.
 */
const SideRails = () => {
  const { t } = useLocale()
  const active = useActiveSection()
  const progressRef = useRef<HTMLSpanElement>(null)
  const dotRef = useRef<HTMLSpanElement>(null)
  const index = SECTION_IDS.indexOf(active)

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const length = document.documentElement.scrollHeight - window.innerHeight
      const progress = length > 0 ? Math.min(1, Math.max(0, window.scrollY / length)) : 0
      if (progressRef.current) progressRef.current.style.scale = `1 ${progress}`
      if (dotRef.current) dotRef.current.style.top = `${progress * 100}%`
    }
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update) }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <>
      <div aria-hidden='true' className='side-rail side-rail-left'>
        <span className='font-display text-sm font-bold text-neon tabular-nums [font-stretch:80%]'>
          {String(index).padStart(2, '0')}
        </span>
        <span className='rail-track'>
          <span ref={progressRef} className='rail-progress' />
          <span ref={dotRef} className='rail-dot' />
        </span>
        <span key={active} className='rail-text animate-[rail-in_0.6s_var(--ease-premium)]'>{t.nav[active]}</span>
      </div>

      <div className='side-rail side-rail-right'>
        <span aria-hidden='true' className='barber-pole' />
        <span aria-hidden='true' className='rail-text'>Barbershop · Tbilisi</span>
        <nav aria-label={t.contact.social} className='flex flex-col items-center gap-1'>
          <ExternalLink href={`https://wa.me/${business.whatsAppNumber}`} label='WhatsApp' className='rail-social'><WhatsAppIcon size={17} /></ExternalLink>
          <ExternalLink href={business.facebookUrl} label='Facebook' className='rail-social'><FacebookIcon size={17} /></ExternalLink>
          <ExternalLink href={business.googleMapsUrl} label='Google Maps' className='rail-social'><MapPinIcon size={17} strokeWidth={1.8} /></ExternalLink>
        </nav>
      </div>
    </>
  )
}

export default SideRails
