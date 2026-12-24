// All academy details live here. Change them once and the whole site updates.
export const site = {
  name: 'Mohsin Bin Javed',
  // PLACEHOLDER: the website's own address without a slash at the end, e.g. 'https://mohsinkhanacademy.com'.
  // It is needed for the sitemap and for the picture shown when a link is shared.
  url: null,
  // PLACEHOLDER: the name is set in lettering until the real logo arrives.
  // Put the file in /public and write its path here, e.g. '/logo.svg'
  logo: null,
  // TEMPORARY: cut out from his YouTube thumbnail. Replace the file with an original photo
  // (transparent background, at least 1400 px tall) and update the size here.
  photo: { src: '/photos/mohsin-khan.webp', width: 657, height: 694, alt: 'Mohsin Bin Javed' },
  // Lives Mohsin Bin Javed has changed (number and wording from the client, 23 December 2026)
  livesChanged: '5000+',
  // One-to-one consultation (mentorship call). Booking link from his Linktree, checked 15 December 2026.
  // PLACEHOLDER: write the price and length once confirmed, e.g. price: '₹999', length: '45 minutes'
  consultation: {
    bookLink: 'https://superprofile.bio/bookings/mohsinbinjaved?sessionId=6a5693212c24760013fb1b53',
    price: null,
    length: null,
  },
  phone: '+91 91095 65399',
  phoneLink: 'tel:+919109565399',
  whatsapp: '919109565399',
  email: 'official.mohsinbinjaved@gmail.com',
  address: ['Near Chahak Hospital', 'Moti Masjid, Bhopal'],
  mapLink: 'https://www.google.com/maps/search/?api=1&query=Mohsin+Khan+Academy+Moti+Masjid+Bhopal',
  social: [
    { label: 'YouTube', href: 'https://www.youtube.com/@Mohsinbinjaved' },
    { label: 'Instagram', href: 'https://www.instagram.com/mohsinkhanacademy/' },
    { label: 'Telegram', href: 'https://t.me/mohsinbinjaved' },
  ],
  // Shown in the hero until the end of the start date, then it changes to "Admissions open"
  nextBatch: { start: '2027-01-04', label: 'In-person batch starts 4 January, 6:30 to 8:30 PM' },
}

export const nav = [
  { to: '/', label: 'Home' },
  { to: '/program', label: 'Program' },
  { to: '/meet', label: 'Meet' },
  { to: '/about', label: 'About' },
  { to: '/testimonials', label: 'Testimonials' },
]

export const whatsappLink = (message = 'Hello, I would like to know more about the program.') =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`

export const ADMISSIONS_OPEN = 'Admissions open. Online and in-person classes'

export function batchLine(now = new Date()) {
  const { start, label } = site.nextBatch
  return now <= new Date(`${start}T23:59:59+05:30`) ? label : ADMISSIONS_OPEN
}
