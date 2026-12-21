import type { ComponentType } from 'react'
import { ClipperIcon, CombIcon, RazorIcon, ScissorsIcon } from 'src/core/components/Icons/ToolIcons.tsx'
import SectionHeading from 'src/core/components/Typography/SectionHeading.tsx'
import useLocale from 'src/hooks/useLocale.ts'
import useProcessAnimation from 'src/modules/home/hooks/useProcessAnimation.ts'

const ICONS: Array<ComponentType<{ className?: string, strokeWidth?: number }>> = [CombIcon, RazorIcon, ClipperIcon, ScissorsIcon]

const ProcessSection = () => {
  const { t } = useLocale()
  const ref = useProcessAnimation()

  return (
    <section ref={ref} id='process' aria-labelledby='process-title' className='relative'>
      <div className='process-pin flex min-h-dvh flex-col justify-center overflow-hidden py-22 md:py-30 lg:py-16'>
        <div className='container-page'>
          <div className='flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between'>
            <SectionHeading id='process-title' index='03' eyebrow={t.process.eyebrow} title={t.process.title} />
            <div aria-hidden='true' className='relative hidden h-px w-64 bg-line lg:block'>
              <span className='process-progress neon-line absolute inset-0 origin-left' />
            </div>
          </div>
        </div>

        <ol className='process-track container-page mt-12 flex flex-col gap-5 lg:mt-16 lg:gap-6 lg:motion-safe:max-w-none lg:motion-safe:flex-row lg:motion-safe:pr-[20vw] lg:motion-safe:pl-[max(var(--container-padding),calc((100vw-var(--container-width))/2+var(--container-padding)))] lg:motion-reduce:grid lg:motion-reduce:grid-cols-2'>
          {t.process.steps.map(({ title, text }, index) => {
            const Icon = ICONS[index]
            return (
              <li key={title} className='process-card panel group relative flex shrink-0 flex-col overflow-hidden p-7 md:p-10 lg:min-h-96 lg:motion-safe:h-[52vh] lg:motion-safe:w-[min(36vw,520px)]'>
                <div className='flex items-start justify-between'>
                  <span
                    aria-hidden='true'
                    className='process-number font-display text-[clamp(5rem,4rem+4vw,9rem)] leading-[0.8] font-black [--fill:100%] [font-stretch:68%] lg:motion-safe:[--fill:0%]'
                    style={{
                      WebkitTextStroke: '1px var(--color-neon)',
                      color: 'transparent',
                      background: 'linear-gradient(to top, var(--color-neon) var(--fill), transparent var(--fill))',
                      WebkitBackgroundClip: 'text',
                      backgroundClip: 'text'
                    }}
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <Icon className='size-14 text-ink-muted transition-[color,rotate] duration-700 ease-premium group-hover:rotate-12 group-hover:text-neon md:size-16' strokeWidth={1.2} />
                </div>
                <div className='mt-10 lg:mt-auto'>
                  <h3 className='text-card uppercase'>{title}</h3>
                  <p className='mt-3 max-w-sm text-ink-muted'>{text}</p>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}

export default ProcessSection
