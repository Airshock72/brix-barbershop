import { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import CrownIcon from 'src/core/components/Icons/CrownIcon.tsx'
import { INTRO_DURATION, skipIntro } from 'src/core/motion/pageEnter.ts'

/**
 * The first screen of a visit: BRIX lights up, a neon line cuts across the middle and the two halves part.
 * Page animations wait for it through getEnterDelay(). With reduced motion it never shows.
 */
const IntroCurtain = () => {
  const ref = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const curtain = ref.current
    if (!curtain) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      skipIntro()
      return
    }

    const context = gsap.context(() => {
      gsap.timeline({ onComplete: () => gsap.set(curtain, { display: 'none' }) })
        .from('.intro-letter', { yPercent: 110, opacity: 0, duration: 0.7, stagger: 0.07, ease: 'expo.out' }, 0.1)
        .from('.intro-crown', { opacity: 0, y: -14, rotation: -20, duration: 0.6, ease: 'back.out(2.5)' }, 0.35)
        .from('.intro-tag', { opacity: 0, y: 10, duration: 0.5, ease: 'power3.out' }, 0.45)
        .to('.intro-cut', { scale: 1, duration: 0.6, ease: 'power3.inOut' }, 0.7)
        .to('.intro-logo', { opacity: 0, scale: 0.96, duration: 0.3, ease: 'power2.in' }, INTRO_DURATION - 0.2)
        .to('.intro-half-top', { yPercent: -100, duration: 0.9, ease: 'expo.inOut' }, INTRO_DURATION)
        .to('.intro-half-bottom', { yPercent: 100, duration: 0.9, ease: 'expo.inOut' }, INTRO_DURATION)
        .to('.intro-cut', { opacity: 0, duration: 0.4 }, INTRO_DURATION + 0.1)
    }, curtain)

    return () => context.revert()
  }, [])

  return (
    <div ref={ref} aria-hidden='true' className='intro-curtain'>
      <div className='intro-half intro-half-top' />
      <div className='intro-half intro-half-bottom' />
      <div className='intro-logo'>
        <div className='flex flex-col items-center gap-4'>
          <CrownIcon className='intro-crown -mb-2 w-14 text-[#ff3355] drop-shadow-[0_0_8px_#ff3355] md:w-16' />
          <span className='flex overflow-hidden font-display text-7xl leading-none font-black [font-stretch:72%] md:text-8xl'>
            {['B', 'R', 'I'].map(letter => <span key={letter} className='intro-letter inline-block'>{letter}</span>)}
            <span className='intro-letter inline-block text-[#fff3f5] [text-shadow:var(--neon-text-shadow)]'>X</span>
          </span>
          <span className='intro-tag text-xs font-semibold tracking-[0.5em] text-[#9b978f] uppercase'>Barbershop</span>
        </div>
      </div>
      <div className='intro-cut' />
    </div>
  )
}

export default IntroCurtain
