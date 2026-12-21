import { useLayoutEffect } from 'react'
import { Outlet } from 'react-router-dom'
import AmbientGrid from 'src/core/components/Ambient/AmbientGrid.tsx'
import CursorGlow from 'src/core/components/Ambient/CursorGlow.tsx'
import Grain from 'src/core/components/Ambient/Grain.tsx'
import SideRails from 'src/core/components/Ambient/SideRails.tsx'
import BackToTop from 'src/core/components/Controls/BackToTop.tsx'
import AppHeader from 'src/modules/header/views/IndexPage.tsx'
import AppFooter from 'src/modules/footer/views/IndexPage.tsx'
import useLocale from 'src/hooks/useLocale.ts'
import useScrollToHash from 'src/hooks/useScrollToHash.ts'

const PublicLayout = () => {
  const { t, locale } = useLocale()
  useScrollToHash()

  // Before paint: heading sizes and fonts depend on :lang().
  useLayoutEffect(() => {
    document.documentElement.lang = locale
  }, [locale])

  return (
    <>
      <a href='#main' className='app-btn app-btn-primary fixed! left-4 top-4 z-90 -translate-y-24 focus:translate-y-0'>
        {t.skipToContent}
      </a>
      <AmbientGrid />
      <CursorGlow />
      <SideRails />
      <AppHeader />
      <main id='main' tabIndex={-1} className='relative z-1 overflow-x-clip outline-none'>
        <Outlet />
      </main>
      <AppFooter />
      <BackToTop />
      <Grain />
    </>
  )
}

export default PublicLayout
