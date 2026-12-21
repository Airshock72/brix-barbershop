// Relative imports only: vite.config.ts loads this file too, where the src/ alias does not exist yet.
import { business } from '../../data/business.ts'
import { services } from '../../data/services.ts'
import { localizePath } from '../helpers/index.ts'
import { en } from '../i18n/en.ts'
import { ka } from '../i18n/ka.ts'
import type { Locale } from '../types/index.ts'

const dictionaries = { ka, en }

export const LOCALES: Array<Locale> = ['ka', 'en']

/** Every page a search engine should know, without the language prefix. */
export const PAGES: Array<string> = ['/']

export interface PageSeo {
  title: string
  description: string
}

export const getPageSeo = (_page: string, locale: Locale): PageSeo => {
  const { seo } = dictionaries[locale]
  return { title: seo.title, description: seo.description }
}

/** Only confirmed facts belong here: unverified hours stay out, and so do self-published ratings. */
export const getStructuredData = (siteUrl: string, _page: string, locale: Locale): object => {
  const { seo, services: copy } = dictionaries[locale]
  const businessId = `${siteUrl}/#barbershop`

  const salon = {
    '@type': 'HairSalon',
    '@id': businessId,
    name: business.name,
    alternateName: business.alternateNames,
    description: seo.description,
    url: siteUrl + localizePath('/', locale),
    image: `${siteUrl}/images/og-image.jpg`,
    telephone: business.phone,
    priceRange: `₾${business.priceRange.min}–${business.priceRange.max}`,
    currenciesAccepted: 'GEL',
    address: {
      '@type': 'PostalAddress',
      streetAddress: business.structuredAddress.street,
      addressLocality: business.structuredAddress.city,
      addressCountry: business.structuredAddress.countryCode
    },
    geo: { '@type': 'GeoCoordinates', ...business.coordinates },
    hasMap: business.googleMapsUrl,
    sameAs: [business.facebookUrl, business.instagramUrl].filter(Boolean),
    ...(business.hours.isVerified && {
      openingHoursSpecification: {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        opens: business.hours.opens,
        closes: business.hours.closes
      }
    }),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: copy.title,
      itemListElement: services.map(({ name, text }) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: name[locale], description: text[locale] }
      }))
    }
  }

  const website = { '@type': 'WebSite', '@id': `${siteUrl}/#website`, name: business.name, url: `${siteUrl}/`, inLanguage: LOCALES }

  return { '@context': 'https://schema.org', '@graph': [salon, website] }
}
