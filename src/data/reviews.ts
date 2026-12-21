import type { Locale, Localized } from 'src/core/types'

export interface Review {
  author: string
  rating: number
  /** The text exactly as published, in the language it is published in. */
  text: string
  lang: Locale
  /** Where the original is not available: Google's own translation, shown as such. */
  isGoogleTranslation?: boolean
  /** Our translation for visitors in the other language, labelled as a translation. */
  translation?: Partial<Localized>
}

/**
 * Genuine Google Maps reviews, as the owner shared them (December 2026). Emojis that did not survive the copy are left out.
 * Ask the reviewers before launch, and never edit the wording.
 */
export const reviews: Array<Review> = [
  {
    author: 'Giorgi Zhvania',
    rating: 5,
    lang: 'ka',
    text: 'ტოპია ხარისხი, გამოცდილება და გემოვნება. 7 წელია უცვლელი ბარბერი. თუ ვინმეს უნდა ხარისხიანათ თმის შეჭრა მობრძანდით.',
    translation: { en: 'Top quality, experience and taste. The same barber for 7 years. If anyone wants a quality haircut, come by.' }
  },
  {
    author: 'Koba Georgia',
    rating: 5,
    lang: 'en',
    text: '💈 Top Barber in Tbilisi!!! 💈 My recommendation to these guys! Top',
    isGoogleTranslation: true
  },
  {
    author: 'Sveta Miroiani',
    rating: 5,
    lang: 'en',
    text: 'Best barbershop in Tbilisi 😌😎💀'
  }
]
