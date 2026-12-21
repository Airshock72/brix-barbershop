import type { ComponentType } from 'react'
import { gsap } from 'gsap'
import { ClipperIcon, CombIcon, RazorIcon, ScissorsIcon } from 'src/core/components/Icons/ToolIcons.tsx'
import useGsap from 'src/hooks/useGsap.ts'

const TOOLS: Record<string, ComponentType<{ className?: string, strokeWidth?: number }>> = {
  scissors: ScissorsIcon,
  comb: CombIcon,
  razor: RazorIcon,
  clipper: ClipperIcon
}

export interface FloatingTool {
  tool: keyof typeof TOOLS
  /** Position and size. Keep them in the page margins, outside the text column. */
  className: string
  rotation: number
  /** Pixels the tool travels while its section scrolls past. */
  parallax: number
  isNeon?: boolean
}

interface FloatingToolsProps {
  tools: Array<FloatingTool>
}

const drift = () => {
  gsap.utils.toArray<HTMLElement>('.floating-tool-inner').forEach((tool, index) => {
    gsap.to(tool, { y: 16, rotation: index % 2 ? '+=8' : '-=8', duration: 4 + index * 0.8, ease: 'sine.inOut', repeat: -1, yoyo: true })
  })
}

/** Line-drawn tools that hover beside the content and drift on scroll. The page must use useScrollReveal. */
const FloatingTools = ({ tools }: FloatingToolsProps) => {
  const ref = useGsap<HTMLDivElement>(drift)

  return (
    <div ref={ref} aria-hidden='true' className='pointer-events-none absolute inset-0 overflow-hidden'>
      {tools.map(({ tool, className, rotation, parallax, isNeon }) => {
        const Icon = TOOLS[tool]
        return (
          <div key={className} data-parallax={parallax} className={`floating-tool ${isNeon ? 'is-neon' : ''} ${className}`}>
            <div className='floating-tool-inner' style={{ rotate: `${rotation}deg` }}>
              <Icon className='w-full' strokeWidth={1.2} />
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default FloatingTools
