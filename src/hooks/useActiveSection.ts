import { useEffect, useState } from 'react'

/** Section ids in page order. The rail and the header highlight the one in the middle of the screen. */
export const SECTION_IDS = ['home', 'about', 'services', 'process', 'gallery', 'reviews', 'booking', 'contact'] as const

export type SectionId = typeof SECTION_IDS[number]

const useActiveSection = (): SectionId => {
  const [active, setActive] = useState<SectionId>('home')

  useEffect(() => {
    // A thin band across the middle of the viewport: whichever section crosses it is the current one.
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ isIntersecting, target }) => {
        if (isIntersecting) setActive(target.id as SectionId)
      })
    }, { rootMargin: '-50% 0px -50% 0px' })

    // Sections mount with the page, after the layout.
    const frame = requestAnimationFrame(() => {
      SECTION_IDS.forEach((id) => {
        const section = document.getElementById(id)
        if (section) observer.observe(section)
      })
    })

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
    }
  }, [])

  return active
}

export default useActiveSection
