import type { Localized } from 'src/core/types'

export interface ImageAsset {
  /** File name in /public/images without the "-<width>.webp" suffix. */
  file: string
  widths: Array<number>
  /** Intrinsic height / width. */
  ratio: number
  alt: Localized
}

const LANDSCAPE = { widths: [640, 1400], ratio: 2 / 3 }
const PORTRAIT = { widths: [640, 1400], ratio: 3 / 2 }

/** Replace a photo by exporting "<file>-<width>.webp" for each width and updating its alt text here. */
export const images = {
  hero: {
    ...LANDSCAPE,
    file: 'hero-clipper-fade',
    alt: { ka: 'ბარბერი მანქანით კისრის ხაზს ასწორებს', en: 'A barber cleaning up a neckline with clippers' }
  },
  beardTrim: {
    ...LANDSCAPE,
    file: 'beard-trim',
    alt: { ka: 'წვერის გასწორება მაკრატლით ბნელ სალონში', en: 'A beard being trimmed with scissors in a low-lit shop' }
  },
  beardDetail: {
    ...PORTRAIT,
    file: 'beard-detail',
    alt: { ka: 'წვერის კონტურის ფორმირება მაკრატლით, შავ-თეთრი ფოტო', en: 'Black and white close-up of a beard line being shaped with scissors' }
  },
  razorFade: {
    ...PORTRAIT,
    file: 'razor-fade',
    alt: { ka: 'ფეიდის დასრულება სამართებლით', en: 'A fade being finished with a straight razor' }
  },
  texturedCrop: {
    ...LANDSCAPE,
    file: 'textured-crop',
    alt: { ka: 'ტექსტურირებული მოკლე ვარცხნილობა ფეიდით', en: 'A textured crop with a fade, seen from behind' }
  },
  interior: {
    ...LANDSCAPE,
    file: 'barbershop-interior',
    alt: { ka: 'ბარბერშოპის ინტერიერი აგურის კედლებით და სავარძლებით', en: 'A barbershop interior with brick walls and barber chairs' }
  },
  chair: {
    ...LANDSCAPE,
    file: 'barber-chair',
    alt: { ka: 'ტყავის ვინტაჟური ბარბერის სავარძელი', en: 'A vintage leather barber chair' }
  },
  lounge: {
    ...LANDSCAPE,
    file: 'vintage-lounge',
    alt: { ka: 'წითელი ბარბერის სავარძელი თბილ, ბნელ ოთახში', en: 'A red barber chair in a warm, dark room' }
  },
  tools: {
    ...LANDSCAPE,
    file: 'barber-tools',
    alt: { ka: 'ბარბერის ხელსაწყოები: მანქანები, მაკრატელი, სავარცხელი', en: 'Barber tools: clippers, scissors and a comb' }
  }
} satisfies Record<string, ImageAsset>

export type ImageKey = keyof typeof images
