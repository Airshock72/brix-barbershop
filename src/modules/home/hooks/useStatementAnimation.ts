import type { RefObject } from 'react'
import { gsap } from 'gsap'
import { SplitText } from 'gsap/SplitText'
import useGsap from 'src/hooks/useGsap.ts'

/** The statement starts dim and lights up word by word, tied to the scroll position. */
const animateStatement = () => {
  const split = SplitText.create('.statement-text', { type: 'words', wordsClass: 'split-part' })

  gsap.fromTo(split.words, { opacity: 0.16 }, {
    opacity: 1,
    stagger: 0.1,
    ease: 'none',
    scrollTrigger: { trigger: '.statement-text', start: 'top 80%', end: 'bottom 45%', scrub: 0.6 }
  })
}

const useStatementAnimation = (): RefObject<HTMLElement | null> => useGsap<HTMLElement>(animateStatement)

export default useStatementAnimation
