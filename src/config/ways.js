import { program } from './program.js'
import { whatsappLink } from './site.js'

// The four moving cards on the Home page. `title` is three lines: large, small, large.
// PLACEHOLDER: `clip` is a short upright video without sound (8 to 15 seconds). Upload it to Cloudinary and paste its link here.
// Until then the picture moves slowly instead. The pictures are cut from his own YouTube thumbnails.
export const ways = [
  { id: 'speak', title: ['Live &', 'virtual keynote', 'Speaker'], href: whatsappLink('Hello, I would like to invite Mohsin sir to speak at our event.'), picture: '/ways/speak.webp', clip: null },
  { id: 'meet', title: ['Book', 'a one to one', 'Meeting'], to: '/meet', picture: '/ways/meet.webp', clip: null },
  { id: 'podcast', title: ['Invite', 'me to your', 'Podcast'], href: whatsappLink('Hello, I would like to invite Mohsin sir to our podcast.'), picture: '/ways/podcast.webp', clip: null },
  { id: 'program', title: ['Join', 'the life changing', 'Program'], to: program.path, picture: '/ways/program.webp', clip: null },
]
