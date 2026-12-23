// Only add a testimonial when the student has agreed to be on the website.

// Vertical student videos, shown as a strip of reels that scrolls sideways.
// PLACEHOLDERS: every reel with `src: null` shows a marked empty card.
//
// src        the video's full address, e.g. a Cloudinary link:
//            'https://res.cloudinary.com/<cloud>/video/upload/q_auto/<file>.mp4'. It plays right in the strip.
// instagram  the code of the public Instagram reel (instagram.com/reel/<code>/). Only used while `src`
//            is still empty: then a tap opens Instagram's own player instead.
// poster     picture shown before the video plays, e.g. '/reels/student-1.webp'
// name    the student's name
const reel = () => ({ src: null, instagram: null, poster: null, name: null })
const insta = (code, src = null) => ({ ...reel(), src, instagram: code, poster: `/reels/${code}.webp` })

export const reels = [
  // Public reels from @mohsinbinjaved (captions: "One of our students…", Communication Mastery Program).
  // The videos are on Cloudinary, so they play right in the strip.
  insta('DYl-PEVzjGP', 'https://res.cloudinary.com/dlxdfe9ev/video/upload/v1797345453/DYl-PEVzjGP_cp70gd.mp4'),
  insta('DYh8WALoIvy', 'https://res.cloudinary.com/dlxdfe9ev/video/upload/v1797345453/DYh8WALoIvy_wt2svj.mp4'),
  insta('DYrSsDmzceg', 'https://res.cloudinary.com/dlxdfe9ev/video/upload/v1797345453/DYrSsDmzceg_zxhl58.mp4'),
  // PLACEHOLDERS for the five "My Students" highlight stories: Instagram stories cannot be embedded,
  // so these need the saved video files.
  reel(), reel(), reel(), reel(), reel(),
]

// Student stories: the large card at the top of the page, and the "where they started" rows below it.
// The first six also stand around the card. Use only what the student really says.
//
// work    what they do and where they live, e.g. 'Student, Bhopal'
// result  what changed, in 2 to 4 words, e.g. 'Speaks up at work'
// text    two or three sentences in the student's own words
// before  a few words, e.g. 'Too shy to speak in class'
// now     a few words, e.g. 'Leads the class discussion'
// photo   optional, e.g. '/photos/student-1.webp'
//
// DEMO CONTENT: these people and words are made up, only to show the design. `demo: true` puts a "Demo" label
// on each one and keeps the page out of Google. Replace every one with a real student before launch,
// and leave `demo` out of the real entries.
const demo = (entry) => ({ photo: null, ...entry, demo: true })

export const stories = [
  demo({ name: 'Ayesha', work: 'Student', result: 'Speaks up in class', text: 'I knew the answers but never raised my hand. Speaking a little every day made it normal. Now I am the one who starts the discussion.', before: 'Too shy to raise a hand', now: 'Starts the discussion' }),
  demo({ name: 'Imran', work: 'Shop owner', result: 'Took his shop online', text: 'I had a small shop and no idea how to reach new people. I learned how to show my work in short videos, and now customers message me first.', before: 'Waited for customers', now: 'Customers message first' }),
  demo({ name: 'Sana', work: 'Teacher', result: 'Has a daily routine', text: 'My days used to disappear. I started with prayer on time and one fixed hour for learning. Everything else slowly found its place.', before: 'No routine at all', now: 'A day built on her values' }),
  demo({ name: 'Faizan', work: 'Graduate', result: 'Chose a direction', text: 'After college I was confused and tried something new every week. I picked one skill, stayed with it and stopped comparing myself to others.', before: 'Confused after college', now: 'Focused on one skill' }),
  demo({ name: 'Zoya', work: 'Homemaker', result: 'Started creating content', text: 'I thought nobody would listen to me. I recorded my first video on my phone, then another one. Now I post every week.', before: 'Afraid of the camera', now: 'Posts every week' }),
  demo({ name: 'Bilal', work: 'Sales executive', result: 'Calmer at home', text: 'I used to bring my anger home from work. I learned to listen first and speak with manners. My family noticed before I did.', before: 'Quick to get angry', now: 'Listens first' }),
]

// Short written testimonials, in the student's own words
export const quotes = [
  demo({ text: 'I stopped waiting for motivation. I just show up now.', name: 'Hamza' }),
  demo({ text: 'For the first time I have a plan for my life, not only wishes.', name: 'Mariam' }),
  demo({ text: 'He listens before he gives advice. That changed a lot for me.', name: 'Arif' }),
  demo({ text: 'I learned to speak to my parents with more respect and patience. Our home feels different.', name: 'Nida' }),
  demo({ text: 'Business always sounded difficult. Now I know what my first step is.', name: 'Yusuf' }),
  demo({ text: 'I recorded my first video after the second week.', name: 'Rida' }),
]

export const isRealReel = (reel) => Boolean(reel.src || reel.instagram)
