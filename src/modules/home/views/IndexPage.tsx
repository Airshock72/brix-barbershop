import useLocale from 'src/hooks/useLocale.ts'
import useScrollReveal from 'src/hooks/useScrollReveal.ts'
import useSeo from 'src/hooks/useSeo.ts'
import AboutSection from 'src/modules/home/views/sections/AboutSection.tsx'
import BookingSection from 'src/modules/home/views/sections/BookingSection.tsx'
import ContactSection from 'src/modules/home/views/sections/ContactSection.tsx'
import GallerySection from 'src/modules/home/views/sections/GallerySection.tsx'
import HeroSection from 'src/modules/home/views/sections/HeroSection.tsx'
import MarqueeSection from 'src/modules/home/views/sections/MarqueeSection.tsx'
import ReviewsSection from 'src/modules/home/views/sections/ReviewsSection.tsx'
import ProcessSection from 'src/modules/home/views/sections/ProcessSection.tsx'
import ServicesSection from 'src/modules/home/views/sections/ServicesSection.tsx'

const IndexPage = () => {
  const { t } = useLocale()
  const ref = useScrollReveal<HTMLDivElement>()
  useSeo({ title: t.seo.title, description: t.seo.description })

  return (
    <div ref={ref}>
      <HeroSection />
      <MarqueeSection />
      <AboutSection />
      <ServicesSection />
      <ProcessSection />
      <GallerySection />
      <ReviewsSection />
      <BookingSection />
      <ContactSection />
    </div>
  )
}

export default IndexPage
