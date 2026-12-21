import type { Dictionary } from 'src/core/i18n/ka.ts'

export const en: Dictionary = {
  languageName: 'English',
  language: 'Language',
  skipToContent: 'Skip to main content',
  backToTop: 'Back to top',

  seo: {
    brand: 'BRIX Barbershop',
    title: 'BRIX Barbershop | Men\'s haircuts & beard care in Tbilisi',
    description: 'BRIX Barbershop in Tbilisi, 17/2 O. Khizanishvili St. Skin fades, classic cuts, beard sculpting and hot towel shaves. Book on WhatsApp.'
  },

  nav: {
    home: 'Home',
    about: 'About',
    services: 'Services',
    process: 'Process',
    gallery: 'Work',
    reviews: 'Reviews',
    booking: 'Booking',
    contact: 'Contact'
  },

  menu: {
    label: 'Main menu',
    open: 'Open menu',
    close: 'Close menu'
  },

  theme: {
    toLight: 'Switch to light theme',
    toDark: 'Switch to dark theme'
  },

  actions: {
    book: 'Book on WhatsApp',
    bookShort: 'Book now',
    services: 'Services & prices',
    directions: 'Get directions',
    openMaps: 'Open in Google Maps',
    newTab: 'opens in a new tab',
    backHome: 'Back to home'
  },

  status: {
    open: 'Open now · until {time}',
    closed: 'Closed · opens at {time}'
  },

  hero: {
    eyebrow: 'Barbershop · Tbilisi',
    titleLines: ['Sharp cuts.', 'Clean lines.', 'Your character.'],
    description: 'A modern barbershop on Khizanishvili Street. Fades, classic cuts and beard work, done with patience, precision and a steady hand.',
    scroll: 'Scroll'
  },

  about: {
    eyebrow: 'About',
    title: 'More than a haircut',
    statement: 'BRIX is a place to slow down for an hour. We listen first, cut with intention and finish every detail by hand, so you walk out as the sharpest version of yourself, not a copy of someone else.',
    principles: [
      { title: 'Precision', text: 'Clean lines and symmetrical fades, checked from every angle.' },
      { title: 'Hygiene', text: 'Sterilised tools, a fresh cape and a clean towel for every client.' },
      { title: 'Atmosphere', text: 'Good music, a calm room and no rush. Your time here is yours.' }
    ]
  },

  services: {
    eyebrow: 'Services',
    title: 'Services & prices',
    description: 'Every service starts with a short consultation and ends with styling.',
    note: 'Prices are indicative. {reports} Google Maps users report {min}–{max} ₾ per visit. We confirm the final price when you book.',
    minutes: '{value} min',
    priceFrom: 'from {price}',
    book: 'Book this service'
  },

  process: {
    eyebrow: 'Process',
    title: 'The BRIX ritual',
    steps: [
      { title: 'Consult', text: 'Before the first cut we talk about your hair, face shape and daily routine.' },
      { title: 'Prepare', text: 'A wash or a hot towel gets hair and skin ready for a cleaner result.' },
      { title: 'Cut', text: 'Clipper, scissors and razor work, checked from every angle.' },
      { title: 'Finish', text: 'Styling, a final line-up and advice on keeping it sharp at home.' }
    ]
  },

  gallery: {
    eyebrow: 'Work',
    title: 'Details make the cut',
    captions: {
      razorFade: 'Razor fade',
      texturedCrop: 'Textured crop',
      beardDetail: 'Beard line',
      interior: 'The shop',
      tools: 'The tools',
      lounge: 'The chair'
    },
    stockNote: 'Illustrative photos. They do not show BRIX Barbershop.'
  },

  reviews: {
    eyebrow: 'Reviews',
    title: 'What clients say',
    stars: '{value} out of 5 stars',
    translation: 'Translation',
    googleTranslation: 'Translated by Google',
    source: 'Google Maps review',
    all: 'All reviews on Google Maps'
  },

  booking: {
    eyebrow: 'Booking',
    title: 'Claim your chair',
    description: 'Pick a service, a day and a time. Your message opens in WhatsApp, ready to send, and we confirm during opening hours.',
    direct: 'Prefer to message us directly?',
    name: 'Name',
    namePlaceholder: 'e.g. Giorgi',
    service: 'Service',
    servicePlaceholder: 'Choose a service',
    day: 'Day',
    time: 'Time',
    noTimes: 'No times left today. Please pick another day.',
    note: 'Note',
    optional: 'optional',
    notePlaceholder: 'Anything we should know?',
    today: 'Today',
    tomorrow: 'Tomorrow',
    submit: 'Send via WhatsApp',
    errors: {
      name: 'Please enter your name.',
      service: 'Please choose a service.',
      time: 'Please choose a time.'
    },
    successTitle: 'Request ready',
    successSent: 'WhatsApp opened in a new tab. Send the message and we will confirm shortly.',
    preview: 'Your message:',
    openAgain: 'Open WhatsApp again',
    again: 'New request',
    message: {
      greeting: 'Hello BRIX! I would like to book.',
      name: 'Name',
      service: 'Service',
      day: 'Day',
      time: 'Time',
      note: 'Note'
    }
  },

  contact: {
    eyebrow: 'Contact',
    title: 'Come by',
    address: 'Address',
    hours: 'Opening hours',
    hoursValue: 'Every day, {opens}–{closes}',
    phone: 'Phone / WhatsApp',
    social: 'Social',
    mapTitle: 'BRIX Barbershop on the map'
  },

  footer: {
    tagline: 'Precision cuts and beard care on Khizanishvili Street, Tbilisi.',
    navigation: 'Navigation',
    contact: 'Contact',
    rights: 'All rights reserved.',
    madeBy: 'Designed & developed by',
    author: 'Gela Lomidze',
    linkedIn: 'Gela Lomidze on LinkedIn',
    demo: 'Demo website. Prices and photos are illustrative.'
  },

  notFound: {
    title: 'Page not found',
    text: 'This page does not exist. Head back to the home page and carry on.'
  }
}
