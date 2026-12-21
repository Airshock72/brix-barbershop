import { gsap } from 'gsap'
import { getEnterDelay } from 'src/core/motion/pageEnter.ts'
import useGsap from 'src/hooks/useGsap.ts'

/** Flat-top hexagons: axial coordinates of the cluster, after the LED ceiling in the shop. */
const CELLS: Array<[number, number]> = [[0, 0], [1, 0], [1, -1], [0, -1], [-1, 1], [0, 1], [2, -1], [2, 0], [1, 1], [-1, 0]]
const RADIUS = 60

interface Line {
  x1: number
  y1: number
  x2: number
  y2: number
}

/** Every tube once: neighbouring hexagons share an edge. */
const buildLines = (): Array<Line> => {
  const seen = new Set<string>()
  const lines: Array<Line> = []
  const round = (value: number) => Math.round(value * 10) / 10

  CELLS.forEach(([q, r]) => {
    const cx = RADIUS * 1.5 * q
    const cy = RADIUS * Math.sqrt(3) * (r + q / 2)
    const corners = Array.from({ length: 6 }, (_, index) => {
      const angle = Math.PI / 3 * index
      return [round(cx + RADIUS * Math.cos(angle)), round(cy + RADIUS * Math.sin(angle))]
    })
    corners.forEach(([x1, y1], index) => {
      const [x2, y2] = corners[(index + 1) % 6]
      const key = [`${x1},${y1}`, `${x2},${y2}`].sort().join('|')
      if (seen.has(key)) return
      seen.add(key)
      // A small gap at each end, like separate tubes meeting at a joint.
      const inset = 0.07
      lines.push({ x1: x1 + (x2 - x1) * inset, y1: y1 + (y2 - y1) * inset, x2: x2 - (x2 - x1) * inset, y2: y2 - (y2 - y1) * inset })
    })
  })
  return lines
}

const LINES = buildLines()
const BOUNDS = LINES.reduce((box, { x1, y1, x2, y2 }) => ({
  minX: Math.min(box.minX, x1, x2), minY: Math.min(box.minY, y1, y2),
  maxX: Math.max(box.maxX, x1, x2), maxY: Math.max(box.maxY, y1, y2)
}), { minX: Infinity, minY: Infinity, maxX: -Infinity, maxY: -Infinity })
const PAD = 20
const VIEW_BOX = `${BOUNDS.minX - PAD} ${BOUNDS.minY - PAD} ${BOUNDS.maxX - BOUNDS.minX + PAD * 2} ${BOUNDS.maxY - BOUNDS.minY + PAD * 2}`

/** The tubes switch on one by one in random order, then one of them stutters now and then. */
const animate = () => {
  const lines = gsap.utils.toArray<SVGLineElement>('.hex-line')
  gsap.from(lines, { strokeDashoffset: 1, duration: 0.5, delay: getEnterDelay() + 0.2, ease: 'power2.out', stagger: { each: 0.05, from: 'random' } })
  gsap.from(lines, { opacity: 0.15, duration: 0.08, repeat: 3, yoyo: true, delay: getEnterDelay() + 0.2, stagger: { each: 0.05, from: 'random' } })

  // A repeating empty tween keeps the rhythm. It belongs to the GSAP context, so it stops when the page unmounts.
  gsap.to({}, {
    duration: 4.5,
    repeat: -1,
    delay: getEnterDelay() + 3,
    onRepeat: () => {
      const tube = gsap.utils.random(lines)
      gsap.timeline()
        .to(tube, { opacity: 0.2, duration: 0.05 })
        .to(tube, { opacity: 1, duration: 0.05 })
        .to(tube, { opacity: 0.35, duration: 0.07 })
        .to(tube, { opacity: 1, duration: 0.2 })
    }
  })
}

interface HexLightsProps {
  className?: string
}

/** A cluster of hexagonal light tubes, after the LED ceiling in the shop. Decorative. */
const HexLights = ({ className = '' }: HexLightsProps) => {
  const ref = useGsap<HTMLDivElement>(animate)

  return (
    <div ref={ref} aria-hidden='true' className={`pointer-events-none ${className}`}>
      <svg viewBox={VIEW_BOX} className='hex-lights h-auto w-full overflow-visible'>
        {LINES.map(({ x1, y1, x2, y2 }) => (
          <line key={`${x1}-${y1}-${x2}-${y2}`} x1={x1} y1={y1} x2={x2} y2={y2} pathLength={1} className='hex-line' />
        ))}
      </svg>
    </div>
  )
}

export default HexLights
