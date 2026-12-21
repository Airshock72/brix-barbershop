import { Route, Routes } from 'react-router-dom'
import IntroCurtain from 'src/core/components/Motion/IntroCurtain.tsx'
import type { Locale } from 'src/core/types'
import PublicLayout from 'src/layouts/PublicLayout.tsx'
import NotFoundPage from 'src/modules/notFound/views/IndexPage.tsx'
import { routes } from 'src/router/routes.ts'

/** The key restarts a page, and so its enter animation, when the language changes. */
const getPageRoutes = (locale: Locale) => routes.map(({ path, element: Page }) =>
  path === ''
    ? <Route key='index' index element={<Page key={locale} />} />
    : <Route key={path} path={path} element={<Page key={locale} />} />
)

/** Georgian lives at the root, English under /en. Both render the same module routes. */
const App = () => (
  <>
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path='/'>{getPageRoutes('ka')}</Route>
        <Route path='/en'>{getPageRoutes('en')}</Route>
        <Route path='*' element={<NotFoundPage />} />
      </Route>
    </Routes>
    <IntroCurtain />
  </>
)

export default App
