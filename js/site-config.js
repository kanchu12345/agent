/* ==========================================================================
   CEYLON VOYAGE SRI LANKA — Centralized Site Configuration (SITE_CONFIG)
   Edit contact details, SLTDA credentials, reviews, and currency rates here.
   Header, Trust Strip, Wizard, Contact Cards, Booking Card, Sticky Mobile Bar,
   and Footer update automatically when values are populated.
   ========================================================================== */

window.SITE_CONFIG = {
  brandName: 'Ceylon Voyage Sri Lanka',
  contact: {
    phoneDisplay: '',          // e.g. '+94 77 123 4567' (empty = clean online-desk state)
    phoneHref: '',             // e.g. '+94771234567'
    whatsappNumber: '',        // digits only, e.g. '94771234567'
    whatsappDisplay: '',       // e.g. '+94 77 123 4567'
    email: '',                 // e.g. 'hello@ceylonvoyage.com'
    officeAddress: '',         // e.g. 'Colombo 03, Sri Lanka'
    address: '',               // alias for officeAddress
    responseSlaText: 'Colombo Desk · Mon–Sun (UTC+5:30)'
  },
  credentials: {
    sltdaLicense: '',          // e.g. 'SLTDA/SQA/TA/00000' (empty = 'Licensed Local Operator')
    sltdaNumber: '',           // alias for sltdaLicense
    googleRating: '',          // e.g. '4.9' (empty = hides unverified numeric score)
    googleCount: '',           // e.g. '120'
    googleUrl: '',             // e.g. 'https://g.page/r/...'
    tripadvisorRating: '',     // e.g. '5.0'
    tripadvisorCount: '',      // e.g. '85'
    tripAdvisorUrl: '',        // e.g. 'https://www.tripadvisor.com/...'
    tripadvisorUrl: ''         // alias for tripAdvisorUrl
  },
  currency: {
    default: 'USD',
    rates: {
      USD: 1,
      EUR: 0.92,
      GBP: 0.79,
      AUD: 1.54
    },
    symbols: {
      USD: '$',
      EUR: '€',
      GBP: '£',
      AUD: 'A$'
    }
  }
};
