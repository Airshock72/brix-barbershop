import type { RefObject } from 'react'
import { gsap } from 'gsap'
import useGsap, { type GsapScope } from 'src/hooks/useGsap.ts'

/**
 * Desktop: the section pins and the steps slide sideways as you scroll, with a neon progress bar.
 * Phones get a vertical list that reveals like the rest of the page.
 */
const animateProcess = ({ scope, isDesktop }: GsapScope) => {
  const track = scope.querySelector<HTMLElement>('.process-track')
  if (!track) return

  if (!isDesktop || window.innerWidth < 1024) {
    gsap.utils.toArray<HTMLElement>('.process-card').forEach((card) => {
      gsap.from(card, { y: 40, opacity: 0, duration: 0.9, ease: 'power3.out', clearProps: 'transform,opacity', scrollTrigger: { trigger: card, start: 'top 88%', once: true } })
    })
    return
  }

  const distance = () => track.scrollWidth - track.clientWidth
  const timeline = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: {
      trigger: '.process-pin',
      start: 'top top',
      end: () => `+=${distance()}`,
      pin: true,
      scrub: 0.8,
      invalidateOnRefresh: true
    }
  })

  timeline
    .to(track, { x: () => -distance(), duration: 1 }, 0)
    .fromTo('.process-progress', { scaleX: 0 }, { scaleX: 1, duration: 1 }, 0)

  // Each card's number fills with neon as it passes the middle of the screen.
  gsap.utils.toArray<HTMLElement>('.process-card').forEach((card) => {
    gsap.fromTo(card.querySelector('.process-number'), { '--fill': '0%' }, {
      '--fill': '100%',
      ease: 'none',
      scrollTrigger: { trigger: card, containerAnimation: timeline, start: 'left 85%', end: 'left 35%', scrub: true }
    })
  })
}

const useProcessAnimation = (): RefObject<HTMLElement | null> => useGsap<HTMLElement>(animateProcess)

export default useProcessAnimation
