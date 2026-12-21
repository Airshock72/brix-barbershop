import type { RefObject } from 'react'
import { gsap } from 'gsap'
import { SplitText } from 'gsap/SplitText'
import { motion } from 'src/core/motion'
import { getEnterDelay } from 'src/core/motion/pageEnter.ts'
import useGsap, { type GsapScope } from 'src/hooks/useGsap.ts'

/** Selectors resolve inside the hero only: the GSAP context is scoped to its ref. */
const animateHero = ({ scope, isDesktop }: GsapScope) => {
  const title = SplitText.create('.hero-title-line', { type: 'chars', mask: 'chars', charsClass: 'split-part' })

  gsap.timeline({ delay: getEnterDelay(), defaults: { ease: motion.ease.premium } })
    .from('.hero-eyebrow', { opacity: 0, x: -20, duration: 0.9 }, 0)
    .from(title.chars, { yPercent: 110, duration: 1.2, stagger: 0.018, onComplete: () => title.revert() }, 0.05)
    .from('.hero-image', { clipPath: 'inset(100% 0% 0% 0% round 10px)', duration: 1.5, ease: motion.ease.reveal, clearProps: 'clipPath' }, 0.1)
    .from('.hero-image img', { scale: 1.35, duration: 2, ease: motion.ease.smooth, clearProps: 'transform' }, 0.1)
    .from('.hero-description', { y: 30, opacity: 0, duration: 1, clearProps: 'transform,opacity' }, 0.55)
    .from('.hero-actions > *', { y: 24, opacity: 0, duration: 0.9, stagger: 0.08, clearProps: 'transform,opacity' }, 0.7)
    .from('.hero-meta > *', { y: 16, opacity: 0, duration: 0.8, stagger: 0.08, clearProps: 'transform,opacity' }, 0.85)
    .from('.hero-bracket', { scale: 0, opacity: 0, duration: 0.7, stagger: 0.08, ease: 'back.out(2)' }, 0.9)
    .from('.hero-scroll', { opacity: 0, duration: 0.8 }, 1.1)

  // The scroll cue's line keeps falling.
  gsap.fromTo('.hero-scroll-line', { scaleY: 0, transformOrigin: 'top' }, { scaleY: 1, duration: 1.4, ease: 'power2.inOut', repeat: -1, yoyo: true })

  // Leaving the hero, its layers move apart.
  if (!isDesktop) return
  gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: scope, start: 'top top', end: 'bottom top', scrub: true } })
    .to('.hero-content', { y: 120, opacity: 0.1 }, 0)
    .to('.hero-photo', { y: -60 }, 0)
    .to('.hero-image img', { scale: 1.12 }, 0)
}

const useHeroAnimation = (): RefObject<HTMLElement | null> => useGsap<HTMLElement>(animateHero)

export default useHeroAnimation
