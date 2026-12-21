import AnimatedTitle from 'src/core/components/Typography/AnimatedTitle.tsx'

interface SectionHeadingProps {
  id: string
  index: string
  eyebrow: string
  title: string
  description?: string
  className?: string
}

const SectionHeading = ({ id, index, eyebrow, title, description, className = '' }: SectionHeadingProps) => (
  <div className={`max-w-3xl ${className}`}>
    <p data-reveal className='eyebrow'>
      <span className='eyebrow-index'>{index}</span>
      <span aria-hidden='true'>/</span>
      {eyebrow}
    </p>
    <AnimatedTitle id={id} text={title} className='mt-6 text-section' />
    {description && <p data-reveal className='mt-6 max-w-xl text-lead text-ink-muted'>{description}</p>}
  </div>
)

export default SectionHeading
