import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScissorsIcon } from 'src/core/components/Icons/ToolIcons.tsx'
import useLocale from 'src/hooks/useLocale.ts'

/** Scissors inside a ring that fills as the page is scrolled. A click makes them snip, then the page glides up. */
const BackToTop = () => {
  const { t } = useLocale()
  const [isShown, setIsShown] = useState(false)
  const ringRef = useRef<SVGCircleElement>(null)
  const iconRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const length = document.documentElement.scrollHeight - window.innerHeight
      const progress = length > 0 ? Math.min(1, Math.max(0, window.scrollY / length)) : 0
      setIsShown(window.scrollY > window.innerHeight * 0.6)
      if (ringRef.current) ringRef.current.style.strokeDashoffset = String(1 - progress)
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

  // The blades open a little on hover.
  const setOpen = (isOpen: boolean) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const icon = iconRef.current
    if (!icon) return
    gsap.to(icon.querySelector('.scissors-blade-left'), { svgOrigin: '24 22', rotation: isOpen ? -12 : 0, duration: 0.35, ease: 'power3.out' })
    gsap.to(icon.querySelector('.scissors-blade-right'), { svgOrigin: '24 22', rotation: isOpen ? 12 : 0, duration: 0.35, ease: 'power3.out' })
  }

  const onClick = () => {
    const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    // The button hides at the top, so keyboard focus moves there as well.
    document.getElementById('main')?.focus({ preventScroll: true })
    window.scrollTo({ top: 0, behavior: isReduced ? 'auto' : 'smooth' })

    const icon = iconRef.current
    if (isReduced || !icon) return
    const left = icon.querySelector('.scissors-blade-left')
    const right = icon.querySelector('.scissors-blade-right')
    gsap.timeline()
      .to(left, { svgOrigin: '24 22', rotation: -16, duration: 0.12, ease: 'power2.out' }, 0)
      .to(right, { svgOrigin: '24 22', rotation: 16, duration: 0.12, ease: 'power2.out' }, 0)
      .to([left, right], { svgOrigin: '24 22', rotation: 0, duration: 0.12, ease: 'power3.in' })
      .to(left, { svgOrigin: '24 22', rotation: -16, duration: 0.12, ease: 'power2.out' })
      .to(right, { svgOrigin: '24 22', rotation: 16, duration: 0.12, ease: 'power2.out' }, '<')
      .to([left, right], { svgOrigin: '24 22', rotation: 0, duration: 0.14, ease: 'power3.in' })
      .fromTo(icon, { y: 0 }, { y: -6, duration: 0.2, yoyo: true, repeat: 1, ease: 'power2.out' }, 0)
  }

  return (
    <button
      type='button'
      aria-label={t.backToTop}
      title={t.backToTop}
      onClick={onClick}
      onPointerEnter={() => setOpen(true)}
      onPointerLeave={() => setOpen(false)}
      className={`back-to-top ${isShown ? 'is-shown' : ''}`}
    >
      <svg viewBox='0 0 64 64' aria-hidden='true' className='back-to-top-ring'>
        <circle cx='32' cy='32' r='31' className='back-to-top-track' />
        <circle ref={ringRef} cx='32' cy='32' r='31' pathLength='1' className='back-to-top-progress' />
      </svg>
      <span ref={iconRef} className='block'>
        <ScissorsIcon className='size-6 md:size-7 xl:size-5' strokeWidth={2.4} />
      </span>
    </button>
  )
}

export default BackToTop
