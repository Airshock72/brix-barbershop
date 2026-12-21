import { ArrowUpRightIcon, ClockIcon, MapPinIcon, PhoneIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import AppButton from 'src/core/components/Buttons/AppButton.tsx'
import ExternalLink from 'src/core/components/Buttons/ExternalLink.tsx'
import { FacebookIcon, WhatsAppIcon } from 'src/core/components/Icons/BrandIcons.tsx'
import SectionHeading from 'src/core/components/Typography/SectionHeading.tsx'
import { format } from 'src/core/i18n'
import { business } from 'src/data/business.ts'
import useLocale from 'src/hooks/useLocale.ts'
import useOpenStatus from 'src/hooks/useOpenStatus.ts'

interface InfoRowProps {
  icon: ReactNode
  label: string
  children: ReactNode
}

const InfoRow = ({ icon, label, children }: InfoRowProps) => (
  <div className='flex gap-5 border-b border-line py-6'>
    <span className='mt-0.5 text-neon'>{icon}</span>
    <div>
      <dt className='text-eyebrow font-semibold tracking-[0.2em] text-ink-muted uppercase [&:lang(ka)]:tracking-wider'>{label}</dt>
      <dd className='mt-2 text-lead text-heading'>{children}</dd>
    </div>
  </div>
)

const ContactSection = () => {
  const { t, locale } = useLocale()
  const { isOpen, time } = useOpenStatus()

  return (
    <section id='contact' aria-labelledby='contact-title' className='relative section-y'>
      <div className='container-page grid gap-14 lg:grid-cols-12 lg:gap-8'>
        <div className='lg:col-span-5'>
          <SectionHeading id='contact-title' index='07' eyebrow={t.contact.eyebrow} title={t.contact.title} />

          <dl data-reveal-group className='mt-10 border-t border-line'>
            <InfoRow icon={<MapPinIcon size={20} strokeWidth={1.6} />} label={t.contact.address}>
              <address className='not-italic'>{business.address[locale]}</address>
            </InfoRow>
            <InfoRow icon={<ClockIcon size={20} strokeWidth={1.6} />} label={t.contact.hours}>
              {format(t.contact.hoursValue, { opens: business.hours.opens, closes: business.hours.closes })}
              <span className='mt-2 flex items-center gap-2.5 text-button text-ink-muted'>
                <span className={`neon-dot ${isOpen ? 'is-open' : ''}`} />
                {format(isOpen ? t.status.open : t.status.closed, { time })}
              </span>
            </InfoRow>
            <InfoRow icon={<PhoneIcon size={20} strokeWidth={1.6} />} label={t.contact.phone}>
              <a href={business.phoneHref} className='transition-colors hover:text-neon'>{business.phone}</a>
            </InfoRow>
          </dl>

          <div data-reveal className='mt-8 flex flex-col gap-3 sm:flex-row'>
            <AppButton href={business.directionsUrl}>
              {t.actions.directions}
              <ArrowUpRightIcon size={18} strokeWidth={1.8} className='arrow-icon' />
            </AppButton>
            <div className='flex gap-3'>
              <ExternalLink href={`https://wa.me/${business.whatsAppNumber}`} label='WhatsApp' className='social-link size-13!'><WhatsAppIcon /></ExternalLink>
              <ExternalLink href={business.facebookUrl} label='Facebook' className='social-link size-13!'><FacebookIcon /></ExternalLink>
            </div>
          </div>
        </div>

        <div data-reveal-image className='image-frame relative min-h-[360px] md:min-h-[460px] lg:col-span-7 lg:min-h-full'>
          <iframe
            title={t.contact.mapTitle}
            src={business.mapEmbedUrl}
            loading='lazy'
            referrerPolicy='no-referrer-when-downgrade'
            className='map-frame absolute inset-0 size-full border-0'
          />
          <ExternalLink href={business.googleMapsUrl} className='absolute bottom-4 left-4 z-1 inline-flex min-h-11 items-center gap-2 rounded-sm bg-(--glass) px-4 text-button font-semibold text-heading backdrop-blur-md transition-colors hover:text-neon'>
            {t.actions.openMaps}
            <ArrowUpRightIcon size={16} strokeWidth={1.8} />
          </ExternalLink>
        </div>
      </div>
    </section>
  )
}

export default ContactSection
