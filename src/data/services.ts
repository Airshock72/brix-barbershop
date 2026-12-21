import type { Localized } from 'src/core/types'
import type { ImageKey } from 'src/data/images.ts'

export interface Service {
  slug: string
  name: Localized
  text: Localized
  /** Minutes. */
  duration: number
  /** GEL. */
  price: number
  /** The price is a starting point. */
  isFrom?: boolean
  /** Shown beside the menu on hover. */
  image: ImageKey
}

// The services come from the Google Maps listing. There is no published menu: durations and prices are
// illustrative, kept inside the 20–50 ₾ range that Google Maps users report.
export const services: Array<Service> = [
  {
    slug: 'custom-cut',
    name: { ka: 'ინდივიდუალური შეჭრა', en: 'Custom cut' },
    text: { ka: 'ფორმა, რომელიც თავის აგებულებას, თმის ზრდის ხაზს და შენს სტილს ერგება.', en: 'A shape built around your head, hairline and style.' },
    duration: 45,
    price: 35,
    image: 'hero'
  },
  {
    slug: 'scissor-cut',
    name: { ka: 'მაკრატლით შეჭრა', en: 'Scissor cut' },
    text: { ka: 'მთლიანად მაკრატლით, რბილი და ბუნებრივი შედეგისთვის.', en: 'All scissors, for a softer, natural finish.' },
    duration: 45,
    price: 30,
    image: 'texturedCrop'
  },
  {
    slug: 'razor-cut',
    name: { ka: 'სამართებლით შეჭრა', en: 'Razor cut' },
    text: { ka: 'სამართებლით დასრულებული კონტურები და ტექსტურა.', en: 'Edges and texture finished with a straight razor.' },
    duration: 50,
    price: 35,
    image: 'razorFade'
  },
  {
    slug: 'long-haircut',
    name: { ka: 'გრძელი თმის შეჭრა', en: 'Long haircut' },
    text: { ka: 'სიგრძის შენარჩუნებით, ფორმით და მოძრაობით.', en: 'Keeps the length, adds shape and movement.' },
    duration: 60,
    price: 40,
    image: 'interior'
  },
  {
    slug: 'buzz-cut',
    name: { ka: 'მოკლედ შეჭრა', en: 'Buzz cut' },
    text: { ka: 'ერთი სიგრძე მთელ თავზე, სუფთა კისერი და კონტურები.', en: 'One length all over, with a clean neckline and edges.' },
    duration: 25,
    price: 20,
    image: 'tools'
  },
  {
    slug: 'beard-trim',
    name: { ka: 'წვერის გასწორება', en: 'Beard trim' },
    text: { ka: 'სიგრძე, ფორმა და მკვეთრი კონტური.', en: 'Length, shape and a sharp line-up.' },
    duration: 25,
    price: 20,
    image: 'beardDetail'
  },
  {
    slug: 'beard-care',
    name: { ka: 'წვერის მოვლა', en: 'Beard maintenance' },
    text: { ka: 'გასწორება ცხელი პირსახოცით, ზეთით და ბალზამით.', en: 'A trim with a hot towel, oil and balm.' },
    duration: 35,
    price: 25,
    image: 'beardTrim'
  },
  {
    slug: 'kids-cut',
    name: { ka: 'ბავშვის შეჭრა', en: 'Children\'s cut' },
    text: { ka: 'პატარა კლიენტებისთვის, მშვიდად და სწრაფად.', en: 'For younger clients, calm and quick.' },
    duration: 30,
    price: 20,
    image: 'chair'
  },
  {
    slug: 'groom-package',
    name: { ka: 'სასიძოს პაკეტი', en: 'Groom package' },
    text: { ka: 'შეჭრა, წვერი და სტაილინგი მნიშვნელოვანი დღისთვის.', en: 'Haircut, beard and styling for the big day.' },
    duration: 90,
    price: 50,
    isFrom: true,
    image: 'lounge'
  }
]
