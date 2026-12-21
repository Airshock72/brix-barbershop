import StockPhotoNote from 'src/core/components/Decor/StockPhotoNote.tsx'
import AppImage from 'src/core/components/Images/AppImage.tsx'
import SectionHeading from 'src/core/components/Typography/SectionHeading.tsx'
import type { ImageKey } from 'src/data/images.ts'
import useLocale from 'src/hooks/useLocale.ts'

type CaptionKey = 'razorFade' | 'texturedCrop' | 'beardDetail' | 'interior' | 'tools' | 'lounge'

interface GalleryItem {
  image: ImageKey & CaptionKey
  /** Grid placement and shape on larger screens. */
  className: string
  sizes: string
  parallax: number
}

/** An editorial, uneven grid: one tall photo anchors the left, the others step around it. */
const ITEMS: Array<GalleryItem> = [
  { image: 'razorFade', className: 'aspect-3/4 sm:row-span-2 sm:aspect-auto lg:col-span-5', sizes: '(min-width: 1024px) 40vw, (min-width: 640px) 50vw, 100vw', parallax: 0 },
  { image: 'interior', className: 'aspect-16/10 lg:col-span-7', sizes: '(min-width: 1024px) 55vw, (min-width: 640px) 50vw, 100vw', parallax: -30 },
  { image: 'texturedCrop', className: 'aspect-4/3 lg:col-span-3 lg:aspect-square', sizes: '(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw', parallax: -60 },
  { image: 'lounge', className: 'aspect-4/3 lg:col-span-4 lg:aspect-auto', sizes: '(min-width: 1024px) 32vw, (min-width: 640px) 50vw, 100vw', parallax: -20 },
  { image: 'tools', className: 'aspect-16/9 sm:col-span-2 lg:col-span-12 lg:aspect-21/8', sizes: '100vw', parallax: 0 }
]

const GallerySection = () => {
  const { t } = useLocale()

  return (
    <section id='gallery' aria-labelledby='gallery-title' className='relative section-y'>
      <div className='container-page'>
        <SectionHeading id='gallery-title' index='04' eyebrow={t.gallery.eyebrow} title={t.gallery.title} />

        <ul className='mt-14 grid gap-4 sm:grid-cols-2 md:gap-5 lg:mt-20 lg:grid-cols-12'>
          {ITEMS.map(({ image, className, sizes, parallax }, index) => (
            <li key={image} data-parallax={parallax || undefined} className={`group relative ${className}`}>
              <figure className='h-full'>
                <div data-reveal-image data-parallax-image className='image-frame image-frame-zoom h-full'>
                  <AppImage image={image} sizes={sizes} />
                </div>
                <figcaption className='pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 md:p-6'>
                  <span className='inline-flex items-center gap-3 rounded-sm bg-(--glass) px-3 py-2 text-caption font-semibold tracking-[0.2em] text-heading uppercase backdrop-blur-md [&:lang(ka)]:tracking-wider'>
                    <span className='text-neon tabular-nums'>{String(index + 1).padStart(2, '0')}</span>
                    {t.gallery.captions[image]}
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <StockPhotoNote className='mt-6 text-ink-muted' />
      </div>
    </section>
  )
}

export default GallerySection
