import { whatsappLink } from './site.js'
import { videos } from './videos.js'

// PLACEHOLDERS: where `price` and `buyLink` are null, the academy has not sent them yet.
// With no buyLink, the button opens WhatsApp with the course name already written.
export const courses = [
  {
    id: 'communication-mastery',
    name: 'Communication Mastery Program',
    mode: '2 months, live classes',
    summary: 'A step-by-step program to start speaking English with confidence, with a two-hour class every day.',
    points: ['Daily speaking practice', 'Topic-based training, one step at a time', 'Confidence and personality development'],
    // Details, price and terms match the Razorpay page (checked 14 December 2026)
    price: '₹3,999',
    buyLink: 'https://pages.razorpay.com/mohsinjvd',
    buyNote: 'Paid securely on Razorpay. Payments are non-refundable.',
    cover: 'sun',
    need: 'I want to speak every day until it feels normal.',
    facts: [['Length', '2 months'], ['Classes', '2 hours, every day']],
    work: [
      ['Daily speaking practice', 'You speak English every day, so it starts to become a habit.'],
      ['Topic-based training', 'Each topic gives you something real to talk about, one step at a time.'],
      ['Confidence building', 'You practise until the fear of being heard gets smaller.'],
      ['Personality development', 'Work on how you carry yourself, not only on the words.'],
    ],
    dailyClasses: true,
    video: videos.mastery,
    terms: [
      'Payments are non-refundable.',
      'Access is shared after your payment goes through.',
      'Attend regularly to get the best results.',
      'Results depend on your own practice and consistency.',
      'Course content is for your personal use only.',
    ],
  },
]

// The fee always comes from `price`, so it only needs changing in one place
export const feeFacts = (course) => [...course.facts, ['Fee', course.price ?? 'Ask on WhatsApp']]

export const findCourse = (id) => courses.find((course) => course.id === id)

export const buyAction = (course) => course.buyLink
  ? { href: course.buyLink, label: 'Buy this course' }
  : { href: whatsappLink(`Hello, I want to join: ${course.name}. Please send me the fee and details.`), label: 'Ask to join' }
