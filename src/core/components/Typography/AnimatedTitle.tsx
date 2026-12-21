import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import useGsap, { type GsapScope } from 'src/hooks/useGsap.ts'
import { getEnterDelay } from 'src/core/motion/pageEnter.ts'

interface AnimatedTitleProps {
  text: string
  as?: 'h1' | 'h2'
  id?: string
  className?: string
}

/** Each line rises out of its own mask, word by word, like a sign being lit. */
const animateTitle = ({ scope }: GsapScope) => {
  const split = SplitText.create(scope, { type: 'lines,words', mask: 'lines', wordsClass: 'split-part' })

  gsap.set(split.words, { yPercent: 115, rotation: 4 })
  ScrollTrigger.create({
    trigger: scope,
    start: 'top 88%',
    once: true,
    onEnter: () => gsap.to(split.words, {
      yPercent: 0,
      rotation: 0,
      duration: 1.1,
      delay: getEnterDelay(),
      stagger: 0.06,
      ease: 'expo.out',
      // Unwrap afterwards, so the text reflows normally when the window is resized.
      onComplete: () => split.revert()
    })
  })
}

/** SplitText replaces the text node, so the text must not change while mounted. Pages restart per language. */
const AnimatedTitle = ({ text, as: Tag = 'h2', id, className = 'text-section' }: AnimatedTitleProps) => {
  const ref = useGsap<HTMLHeadingElement>(animateTitle)

  return <Tag ref={ref} id={id} className={className}>{text}</Tag>
}

export default AnimatedTitle
