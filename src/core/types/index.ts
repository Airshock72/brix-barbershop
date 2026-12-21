import type { ComponentType } from 'react'

export type Locale = 'ka' | 'en'

export type Localized = Record<Locale, string>

export interface RouteType {
  /** Relative to the locale root: '' is the home page. */
  path: string
  element: ComponentType
}
