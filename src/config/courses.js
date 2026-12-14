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
    points: ['Daily speaking practice', 'Topic-based training, one step at a time', 'Confidence building'],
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
  {
    id: 'english-communication',
    name: 'English Communication & Personality Development',
    mode: 'In Bhopal and online',
    summary: 'For anyone who understands English but stops when it is time to speak.',
    points: ['Speaking turns in class, one student at a time', 'Listen, memorize and perform practice', 'Confidence and personality development'],
    price: null,
    buyLink: null,
    cover: 'sky',
    need: 'I understand English, but I stop when I have to reply.',
    facts: [['Where', 'Bhopal or online'], ['Who it suits', 'Anyone who hesitates']],
    work: [
      ['A turn to speak', 'Students speak one at a time, so everyone gets practice.'],
      ['Listen, memorize, perform', 'Hear a real sentence, make it yours, then say it in front of people.'],
      ['Personality development', 'Work on how you carry yourself, not only on the words.'],
    ],
    dailyClasses: false,
    video: videos.liveClass,
    terms: [],
  },
  {
    id: 'mentorship',
    name: 'One-to-one Mentorship',
    mode: 'Private session',
    summary: 'Time alone with Mohsin Khan to work on what is holding you back.',
    points: ['Communication and confidence', 'Career and skill guidance', 'Practical next steps for you'],
    price: null,
    buyLink: null,
    cover: 'ink',
    need: 'I need someone to guide me, not another class.',
    facts: [['Format', 'One to one'], ['With', 'Mohsin Khan']],
    work: [
      ['Communication and confidence', 'Talk through where you get stuck and what to practise.'],
      ['Career and skills', 'Get guidance on the skill or direction you are thinking about.'],
      ['Next steps', 'Finish with something practical to do, not only motivation.'],
    ],
    dailyClasses: false,
    video: videos.story,
    terms: [],
  },
]

// The fee always comes from `price`, so it only needs changing in one place
export const feeFacts = (course) => [...course.facts, ['Fee', course.price ?? 'Ask on WhatsApp']]

export const findCourse = (id) => courses.find((course) => course.id === id)

export const buyAction = (course) => course.buyLink
  ? { href: course.buyLink, label: 'Buy this course' }
  : { href: whatsappLink(`Hello, I want to join: ${course.name}. Please send me the fee and details.`), label: 'Ask to join' }
