import type { ReactNode } from 'react'
import useLocale from 'src/hooks/useLocale.ts'

interface ExternalLinkProps {
  href: string
  children: ReactNode
  className?: string
  /** For icon-only links. */
  label?: string
}

const ExternalLink = ({ href, children, className, label }: ExternalLinkProps) => {
  const { t } = useLocale()

  return (
    <a href={href} target='_blank' rel='noopener noreferrer' aria-label={label && `${label} (${t.actions.newTab})`} title={label} className={className}>
      {children}
      {!label && <span className='sr-only'> ({t.actions.newTab})</span>}
    </a>
  )
}

export default ExternalLink
