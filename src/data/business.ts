import type { Localized } from 'src/core/types'

interface Business {
  name: string
  /** Other spellings: the Google Maps listing and the Georgian name on the sign. Only help search engines match the site. */
  alternateNames: Array<string>
  /** Per visit, as reported by Google Maps users. */
  priceRange: { min: number, max: number, reports: number }
  phone: string
  phoneHref: string
  /** Digits only, with the country code, as wa.me links expect. */
  whatsAppNumber: string
  address: Localized
  addressShort: Localized
  structuredAddress: { street: string, city: string, countryCode: string }
  coordinates: { latitude: number, longitude: number }
  googleMapsUrl: string
  directionsUrl: string
  mapEmbedUrl: string
  facebookUrl: string
  instagramUrl?: string
  /**
   * Every day of the week, 24-hour "HH:MM" in Tbilisi time. Drives the open/closed badge and the booking times.
   * isVerified: false keeps the hours out of the structured data for search engines.
   */
  hours: { opens: string, closes: string, isVerified: boolean }
  timeZone: string
  usesStockPhotos: boolean
  isDemo: boolean
}

const COORDINATES = { latitude: 41.7948675, longitude: 44.8173094 }

/** Single source of truth for business facts. Never repeat these values in components. */
export const business: Business = {
  name: 'BRIX Barbershop',
  alternateNames: ['BriX Barbershop', 'ბრიქს'],
  priceRange: { min: 20, max: 50, reports: 12 },

  phone: '+995 510 10 08 87',
  phoneHref: 'tel:+995510100887',
  whatsAppNumber: '995510100887',

  address: {
    ka: 'ო. ხიზანიშვილის ქუჩა 17/2, თბილისი',
    en: '17/2 O. Khizanishvili Street, Tbilisi, Georgia'
  },
  addressShort: {
    ka: 'ხიზანიშვილის 17/2, თბილისი',
    en: '17/2 Khizanishvili St, Tbilisi'
  },
  structuredAddress: {
    street: '17/2 O. Khizanishvili Street',
    city: 'Tbilisi',
    countryCode: 'GE'
  },
  coordinates: COORDINATES,

  googleMapsUrl: 'https://www.google.com/maps/place/BriX+Barbershop/@41.7948675,44.8147345,17z/data=!3m1!4b1!4m6!3m5!1s0x40446d0023334faf:0x22ab1a8a5202f3f6!8m2!3d41.7948675!4d44.8173094!16s%2Fg%2F11z9hd1zc7',
  directionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${COORDINATES.latitude},${COORDINATES.longitude}`,
  mapEmbedUrl: `https://maps.google.com/maps?q=${COORDINATES.latitude},${COORDINATES.longitude}&z=17&output=embed`,
  facebookUrl: 'https://www.facebook.com/p/BRIX-Barbershop-61594165795942/',

  // From the Google Maps listing, December 2026: every day, 10 am to 8 pm.
  hours: { opens: '10:00', closes: '20:00', isVerified: true },
  timeZone: 'Asia/Tbilisi',

  // Shows the "illustrative photos" note. Set to false once /public/images holds BRIX's own work.
  usesStockPhotos: true,

  // Shows the demo notice in the footer (prices and photos are illustrative). The booking form always opens WhatsApp.
  isDemo: true
}
