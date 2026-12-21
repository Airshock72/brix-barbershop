import type { RefObject } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import useGsap from 'src/hooks/useGsap.ts'

/**
 * Each track holds its content twice and slides by one copy, forever.
 * Scrolling pushes it faster, in the direction of the scroll, then it settles back.
 */
const animateMarquee = () => {
  const loops = gsap.utils.toArray<HTMLElement>('.marquee-track').map((track) => {
    const isReverse = track.dataset.direction === 'reverse'
    return gsap.fromTo(track, { xPercent: isReverse ? -50 : 0 }, { xPercent: isReverse ? 0 : -50, duration: 38, ease: 'none', repeat: -1 })
  })

  const boost = { value: 1 }
  ScrollTrigger.create({
    trigger: '.marquee-wrap',
    start: 'top bottom',
    end: 'bottom top',
    onUpdate: (self) => {
      const velocity = gsap.utils.clamp(-6, 6, self.getVelocity() / 250)
      gsap.to(boost, {
        value: velocity === 0 ? 1 : velocity,
        duration: 0.3,
        overwrite: true,
        onUpdate: () => loops.forEach(loop => loop.timeScale(boost.value)),
        onComplete: () => { gsap.to(boost, { value: Math.sign(boost.value) || 1, duration: 1.2, onUpdate: () => loops.forEach(loop => loop.timeScale(boost.value)) }) }
      })
    }
  })
}

const useMarqueeAnimation = (): RefObject<HTMLDivElement | null> => useGsap<HTMLDivElement>(animateMarquee)

export default useMarqueeAnimation
