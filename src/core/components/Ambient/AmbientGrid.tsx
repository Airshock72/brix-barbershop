/** Columns of the page grid, drawn as hairlines across the whole window. Two of them carry a running spark. */
const LINES = [
  { left: '0%' },
  { left: '25%', spark: 0 },
  { left: '50%' },
  { left: '75%', spark: 4.5 },
  { left: '100%' }
]

const AmbientGrid = () => (
  <div aria-hidden='true' className='ambient-grid'>
    <div className='ambient-grid-inner container-page'>
      <div className='relative h-full'>
        {LINES.map(({ left, spark }) => (
          <span key={left} className='ambient-line' style={{ left }}>
            {spark !== undefined && <span className='ambient-spark' style={{ animationDelay: `${spark}s` }} />}
          </span>
        ))}
      </div>
    </div>
  </div>
)

export default AmbientGrid
