// ------------------------------------------------------------------
//  LIMAS LUXURY ABAYAS — ONE PLACE FOR EVERY BUSINESS DETAIL
//  Update the values below and rebuild; header, footer, contact page,
//  checkout (WhatsApp orders) and SEO data all read from here.
// ------------------------------------------------------------------

export const brand = {
  name: 'Limas Luxury Abayas',
  shortName: 'Limas Abayas',
  tagline: 'Luxury modest wear, made to be remembered.',
  description:
    'Limas Luxury Abayas — premium abayas, kaftans, jilbabs and hijabs for the modern Muslimah. Elegant cuts, rich fabrics and delivery across Nigeria.',

  // WhatsApp number in international format, digits only (e.g. 2348012345678).
  // Orders from the checkout page open a WhatsApp chat with this number.
  whatsapp: '2340000000000',
  phone: '+234 000 000 0000',
  email: 'hello@limasabayas.com.ng',
  address: 'Nigeria',
  hours: 'Mon – Sat, 9:00am – 7:00pm',

  instagram: 'https://www.instagram.com/limasluxuryabayas/',
  facebook: 'https://www.facebook.com/100063610209188/',

  currency: 'NGN',
} as const

export const phoneHref = `tel:${brand.phone.replace(/\s/g, '')}`

export const enquiryMessage = `Hello ${brand.name}, I'd like to make an enquiry.`

export const whatsappLink =(message?: string) =>
  `https://wa.me/${brand.whatsapp}${message ? `?text=${encodeURIComponent(message)}` : ''}`
