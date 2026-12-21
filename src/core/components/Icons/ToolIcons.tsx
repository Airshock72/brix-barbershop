/** Line drawings of barber tools, for decoration. They inherit the text color. */
interface ToolIconProps {
  className?: string
  strokeWidth?: number
}

const svgProps = (className?: string, strokeWidth = 1.5) => ({
  viewBox: '0 0 48 48',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
  className
})

/** Pointing up. Each blade is its own group around the pivot, so the blades can snip. */
export const ScissorsIcon = ({ className, strokeWidth }: ToolIconProps) => (
  <svg {...svgProps(className, strokeWidth)}>
    <g className='scissors-blade-left' style={{ transformOrigin: '24px 22px' }}>
      <circle cx='14' cy='37' r='6' />
      <path d='M18 32.5 24 22l7-17' />
    </g>
    <g className='scissors-blade-right' style={{ transformOrigin: '24px 22px' }}>
      <circle cx='34' cy='37' r='6' />
      <path d='M30 32.5 24 22l-7-17' />
    </g>
    <circle cx='24' cy='22' r='1.2' fill='currentColor' stroke='none' />
  </svg>
)

export const CombIcon = ({ className, strokeWidth }: ToolIconProps) => (
  <svg {...svgProps(className, strokeWidth)}>
    <rect x='6' y='14' width='36' height='8' rx='2' />
    {Array.from({ length: 11 }, (_, index) => (
      <path key={index} d={`M${9 + index * 3} 22v${index < 5 ? 12 : 9}`} />
    ))}
  </svg>
)

export const RazorIcon = ({ className, strokeWidth }: ToolIconProps) => (
  <svg {...svgProps(className, strokeWidth)}>
    <path d='M6 30c8-1 18-6 26-14l4 4c-7 8-17 12-28 13Z' />
    <path d='M32 16l4-4c1.5-1.5 3.5-1.5 5 0s1.5 3.5 0 5l-4 4' />
    <circle cx='34.5' cy='18.5' r='1' fill='currentColor' stroke='none' />
  </svg>
)

export const ClipperIcon = ({ className, strokeWidth }: ToolIconProps) => (
  <svg {...svgProps(className, strokeWidth)}>
    <path d='M16 12h16l-2 30a3 3 0 0 1-3 2.8h-6A3 3 0 0 1 18 42Z' />
    <path d='M15 6h18v6H15Z' />
    <path d='M18 6V3M22 6V3M26 6V3M30 6V3' />
    <path d='M21 22h6M21 26h6' />
  </svg>
)
