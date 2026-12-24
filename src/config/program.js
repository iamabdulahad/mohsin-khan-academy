import { videos } from './videos.js'

// The one program on the website. The fee, payment link and terms match the Razorpay page (checked 14 December 2026).
export const program = {
  name: 'Communication Mastery Program',
  kind: 'Life Changing Program',
  path: '/program/communication-mastery',
  summary: 'Two months of live classes for your communication, your personal life and your first steps in business.',
  price: '₹3,999',
  payLink: 'https://pages.razorpay.com/mohsinjvd',
  payNote: 'Paid securely on Razorpay. Payments are non-refundable.',
  facts: [['Length', '2 months'], ['Format', 'Live program'], ['Classes', '2 hours, every day'], ['Where', 'Online or in person']],
  // When a batch has started, write the next one here and in `nextBatch` in site.js.
  // PLACEHOLDER: the online batch needs its next start date and time.
  batches: [
    { name: 'In person', starts: '4 January 2027', time: '6:30 to 8:30 PM', place: 'At the academy, Moti Masjid, Bhopal' },
    { name: 'Online', starts: 'Ask for the next date', time: null, place: 'Join live from anywhere' },
  ],
  trailer: videos.mastery,
  // Why you should join: the three things the program teaches
  reasons: [
    { title: 'Improve your communication', text: 'Speak every day in live classes until you can say what you mean clearly, at home, at work and in front of people.' },
    { title: 'Change your personal life', text: 'Learn to manage your time, your habits and your relationships, guided by Islamic values.' },
    { title: 'Understand business and start one', text: 'Learn how a business works, how to start online and how to use content creation to grow it.' },
  ],
  before: [
    'You feel confused about where life is going',
    'You know what you want to say, but stay quiet',
    'Your days pass without a routine',
    'You want to earn online, but don’t know where to begin',
  ],
  after: [
    'You have a clear direction and a next step',
    'You speak up with confidence and good manners',
    'Your day has a routine built on your values',
    'You know how to start a business and create content for it',
  ],
  terms: [
    'Payments are non-refundable.',
    'Access is shared after your payment goes through.',
    'Attend regularly to get the best results.',
    'Results depend on your own practice and consistency.',
    'Program content is for your personal use only.',
  ],
}
