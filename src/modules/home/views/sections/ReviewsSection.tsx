import { ArrowUpRightIcon, StarIcon } from 'lucide-react'
import ExternalLink from 'src/core/components/Buttons/ExternalLink.tsx'
import SectionHeading from 'src/core/components/Typography/SectionHeading.tsx'
import { format } from 'src/core/i18n'
import { business } from 'src/data/business.ts'
import { reviews } from 'src/data/reviews.ts'
import useLocale from 'src/hooks/useLocale.ts'

/** Genuine Google Maps reviews, word for word. The rating stays per review: no self-published average. */
const ReviewsSection = () => {
  const { t, locale } = useLocale()

  return (
    <section id='reviews' aria-labelledby='reviews-title' className='relative section-y'>
      <div className='container-page'>
        <div className='flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between'>
          <SectionHeading id='reviews-title' index='05' eyebrow={t.reviews.eyebrow} title={t.reviews.title} />
          <div data-reveal>
            <ExternalLink href={business.googleMapsUrl} className='group inline-flex min-h-11 items-center gap-2 text-button font-semibold text-heading transition-colors hover:text-neon'>
              {t.reviews.all}
              <ArrowUpRightIcon size={18} strokeWidth={1.6} className='arrow-icon' />
            </ExternalLink>
          </div>
        </div>

        <ul data-reveal-group className='mt-14 grid gap-5 md:grid-cols-3 lg:mt-20'>
          {reviews.map(({ author, rating, text, lang, isGoogleTranslation, translation }, index) => {
            const translated = translation?.[locale]
            return (
              <li key={author} data-tilt className='group h-full'>
                <figure className='panel relative flex h-full flex-col overflow-hidden p-7 transition-[border-color,box-shadow] duration-500 group-hover:border-line-strong md:p-9'>
                  {/* A neon quote mark, and a line that lights up on hover. */}
                  <span aria-hidden='true' className='neon-text pointer-events-none absolute -top-6 right-6 font-display text-[9rem] leading-none font-black opacity-80'>”</span>
                  <span aria-hidden='true' className='neon-line absolute inset-x-0 top-0 h-px origin-left scale-x-0 transition-transform duration-700 ease-premium group-hover:scale-x-100' />

                  <div role='img' aria-label={format(t.reviews.stars, { value: rating })} className='flex gap-1 text-neon'>
                    {Array.from({ length: 5 }, (_, star) => (
                      <StarIcon key={star} size={16} strokeWidth={1.5} className={star < rating ? 'fill-current drop-shadow-[0_0_4px_var(--color-neon)]' : 'opacity-30'} />
                    ))}
                  </div>

                  <blockquote lang={lang} className='mt-6 flex-1 font-display text-xl leading-snug font-semibold text-heading [font-stretch:90%] md:text-[1.375rem]'>
                    <p>{text}</p>
                  </blockquote>

                  {translated && lang !== locale && (
                    <p className='mt-4 border-l-2 border-line-strong pl-4 text-button text-ink-muted'>
                      <span className='mb-1 block text-caption font-semibold tracking-wider text-ink-muted uppercase'>{t.reviews.translation}</span>
                      {translated}
                    </p>
                  )}

                  <figcaption className='mt-8 flex items-center gap-4 border-t border-line pt-6'>
                    <span aria-hidden='true' className='grid size-11 shrink-0 place-items-center rounded-full border border-line font-display font-bold text-heading'>
                      {author.charAt(0)}
                    </span>
                    <span className='min-w-0'>
                      <span className='block truncate font-semibold text-heading'>{author}</span>
                      <span className='block text-caption text-ink-muted'>
                        {isGoogleTranslation ? `${t.reviews.source} · ${t.reviews.googleTranslation}` : t.reviews.source}
                      </span>
                    </span>
                    <span aria-hidden='true' className='ml-auto font-display text-sm font-bold text-neon tabular-nums'>{String(index + 1).padStart(2, '0')}</span>
                  </figcaption>
                </figure>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

export default ReviewsSection
