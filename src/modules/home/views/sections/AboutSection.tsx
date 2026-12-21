import { ShieldCheckIcon, SparklesIcon, RulerIcon } from 'lucide-react'
import FloatingTools, { type FloatingTool } from 'src/core/components/Ambient/FloatingTools.tsx'
import AppImage from 'src/core/components/Images/AppImage.tsx'
import SectionHeading from 'src/core/components/Typography/SectionHeading.tsx'
import useLocale from 'src/hooks/useLocale.ts'
import useStatementAnimation from 'src/modules/home/hooks/useStatementAnimation.ts'

const ICONS = [RulerIcon, ShieldCheckIcon, SparklesIcon]

const TOOLS: Array<FloatingTool> = [
  { tool: 'razor', className: 'top-[30%] right-[1%] w-16 max-xl:hidden', rotation: 30, parallax: -160 },
  { tool: 'comb', className: 'bottom-[12%] left-[1%] w-16 max-xl:hidden', rotation: -60, parallax: 120, isNeon: true }
]

const AboutSection = () => {
  const { t } = useLocale()
  const ref = useStatementAnimation()

  return (
    <section ref={ref} id='about' aria-labelledby='about-title' className='relative section-y'>
      <FloatingTools tools={TOOLS} />
      <div className='container-page relative'>
        <SectionHeading id='about-title' index='01' eyebrow={t.about.eyebrow} title={t.about.title} />

        <div className='mt-14 grid gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-8'>
          <p className='statement-text font-display text-statement leading-(--text-statement--line-height) font-semibold text-heading [font-stretch:88%] lg:col-span-7'>
            {t.about.statement}
          </p>

          <div className='lg:col-span-4 lg:col-start-9'>
            <div data-reveal-image data-parallax-image className='image-frame aspect-4/5'>
              <AppImage image='beardDetail' sizes='(min-width: 1024px) 30vw, 100vw' />
            </div>
          </div>
        </div>

        <ul data-reveal-group className='mt-16 grid border-t border-line md:grid-cols-3 lg:mt-24'>
          {t.about.principles.map(({ title, text }, index) => {
            const Icon = ICONS[index]
            return (
              <li key={title} className='group border-b border-line py-8 md:border-b-0 md:py-10 md:pr-8 md:not-first:border-l md:not-first:pl-8'>
                <div className='flex items-center justify-between'>
                  <span className='font-display text-sm font-bold text-neon tabular-nums'>{String(index + 1).padStart(2, '0')}</span>
                  <Icon size={22} strokeWidth={1.4} className='text-ink-muted transition-[color,rotate] duration-500 ease-premium group-hover:rotate-[-8deg] group-hover:text-neon' />
                </div>
                <h3 className='mt-6 text-card uppercase'>{title}</h3>
                <p className='mt-3 max-w-xs text-ink-muted'>{text}</p>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

export default AboutSection
