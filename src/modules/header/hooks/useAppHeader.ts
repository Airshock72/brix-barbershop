import { type RefObject, useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { getEnterDelay } from 'src/core/motion/pageEnter.ts'
import useGsap from 'src/hooks/useGsap.ts'
import useLocale from 'src/hooks/useLocale.ts'
import type { SectionId } from 'src/hooks/useActiveSection.ts'

/** Scrolling less than this neither hides nor shows the header. */
const SCROLL_TOLERANCE = 6
const ALWAYS_SHOWN_UNTIL = 120
const DESKTOP_QUERY = '(min-width: 1280px)'

export interface NavItem {
  id: SectionId
  label: string
  path: string
}

interface UseAppHeader {
  navItems: Array<NavItem>
  headerRef: RefObject<HTMLElement | null>
  isHidden: boolean
  isScrolled: boolean
  menuRef: RefObject<HTMLDialogElement | null>
  openMenu: () => void
  closeMenu: () => void
}

const animateHeader = () => {
  const delay = getEnterDelay()
  gsap.from('.header-bar', { y: -90, opacity: 0, duration: 1, delay, ease: 'expo.out', clearProps: 'transform,opacity' })
  gsap.from('.header-item', { y: -14, opacity: 0, duration: 0.6, delay: delay + 0.3, stagger: 0.05, ease: 'power3.out', clearProps: 'transform,opacity' })
}

const useAppHeader = (): UseAppHeader => {
  const { t, to } = useLocale()
  const [isHidden, setIsHidden] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const headerRef = useGsap<HTMLElement>(animateHeader)
  const menuRef = useRef<HTMLDialogElement>(null)

  const openMenu = () => menuRef.current?.showModal()
  const closeMenu = () => menuRef.current?.close()

  useEffect(() => {
    let previous = window.scrollY
    // Hides on the way down, returns on the way up.
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24)
      const distance = window.scrollY - previous
      if (Math.abs(distance) < SCROLL_TOLERANCE) return
      previous = window.scrollY
      setIsHidden(distance > 0 && window.scrollY > ALWAYS_SHOWN_UNTIL)
    }
    const desktopMedia = window.matchMedia(DESKTOP_QUERY)

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    desktopMedia.addEventListener('change', closeMenu)
    return () => {
      window.removeEventListener('scroll', onScroll)
      desktopMedia.removeEventListener('change', closeMenu)
    }
  }, [])

  const ids: Array<SectionId> = ['about', 'services', 'process', 'gallery', 'booking', 'contact']

  return {
    navItems: ids.map(id => ({ id, label: t.nav[id], path: to(`/#${id}`) })),
    headerRef,
    isHidden,
    isScrolled,
    menuRef,
    openMenu,
    closeMenu
  }
}

export default useAppHeader
