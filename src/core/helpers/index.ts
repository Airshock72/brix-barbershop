import type { Locale } from 'src/core/types'

const EN_PREFIX = '/en'

export const getLocaleFromPath = (pathname: string): Locale =>
  pathname === EN_PREFIX || pathname.startsWith(`${EN_PREFIX}/`) ? 'en' : 'ka'

/** Removes the locale prefix: '/en/services/x' -> '/services/x', '/en' -> '/'. */
export const stripLocale = (pathname: string): string =>
  getLocaleFromPath(pathname) === 'en' ? pathname.slice(EN_PREFIX.length) || '/' : pathname

/** Adds the locale prefix to a locale-less path such as '/', '/#contact' or '/services/x'. */
export const localizePath = (path: string, locale: Locale): string => {
  if (locale === 'ka') return path
  return path === '/' || path.startsWith('/#') ? `${EN_PREFIX}${path.slice(1)}` : `${EN_PREFIX}${path}`
}
