import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

/** A soft neon spotlight that trails the mouse. Fine pointers only, and never with reduced motion. */
const CursorGlow = () => {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const glow = ref.current
    const media = window.matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)')
    if (!glow || !media.matches) return

    const moveX = gsap.quickTo(glow, 'x', { duration: 0.9, ease: 'power3.out' })
    const moveY = gsap.quickTo(glow, 'y', { duration: 0.9, ease: 'power3.out' })

    const onMove = ({ clientX, clientY }: PointerEvent) => {
      glow.classList.add('is-active')
      moveX(clientX)
      moveY(clientY)
    }
    const onLeave = () => glow.classList.remove('is-active')

    window.addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
    return () => {
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return <div ref={ref} aria-hidden='true' className='cursor-glow' />
}

export default CursorGlow
