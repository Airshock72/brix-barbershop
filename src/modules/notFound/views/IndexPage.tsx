import AppButton from 'src/core/components/Buttons/AppButton.tsx'
import { ScissorsIcon } from 'src/core/components/Icons/ToolIcons.tsx'
import AnimatedTitle from 'src/core/components/Typography/AnimatedTitle.tsx'
import useLocale from 'src/hooks/useLocale.ts'
import useScrollReveal from 'src/hooks/useScrollReveal.ts'
import useSeo from 'src/hooks/useSeo.ts'

const IndexPage = () => {
  const { t, to } = useLocale()
  const ref = useScrollReveal<HTMLElement>()
  useSeo({ title: `${t.notFound.title} | ${t.seo.brand}`, description: t.notFound.text, noIndex: true })

  return (
    <section ref={ref} className='container-page flex min-h-dvh flex-col items-center justify-center pt-(--header-space) pb-16 text-center'>
      <div data-reveal='scale' className='relative flex items-center justify-center'>
        <p aria-hidden='true' className='font-display text-[9rem] leading-none font-black [font-stretch:68%] md:text-[14rem]'>
          <span className='outline-text'>4</span>
          <span className='neon-outline'>0</span>
          <span className='outline-text'>4</span>
        </p>
        <ScissorsIcon className='absolute size-16 rotate-90 text-neon md:size-24' strokeWidth={1.4} />
      </div>
      <AnimatedTitle as='h1' text={t.notFound.title} className='mt-6 text-section' />
      <p data-reveal className='mt-4 mb-10 max-w-md text-lead text-ink-muted'>{t.notFound.text}</p>
      <div data-reveal><AppButton href={to('/')}>{t.actions.backHome}</AppButton></div>
    </section>
  )
}

export default IndexPage
