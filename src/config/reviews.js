// Only add a review when the student has agreed to be on the website.

// Vertical student videos, shown as a strip of reels that scrolls sideways.
// PLACEHOLDERS: every reel with `src: null` shows a marked empty card.
//
// src        the video's full address, e.g. a Cloudinary link:
//            'https://res.cloudinary.com/<cloud>/video/upload/q_auto/<file>.mp4'. It plays right in the strip.
// instagram  the code of the public Instagram reel (instagram.com/reel/<code>/). Only used while `src`
//            is still empty: then a tap opens Instagram's own player instead.
// poster     picture shown before the video plays, e.g. '/reels/student-1.webp'
// name    the student's name
// course  a course id from courses.js, e.g. 'communication-mastery'
const reel = () => ({ src: null, instagram: null, poster: null, name: null, course: null })
const insta = (code, src = null) => ({ ...reel(), src, instagram: code, poster: `/reels/${code}.webp`, course: 'communication-mastery' })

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

// Wide review videos from YouTube. The first one is shown large.
// PLACEHOLDERS: every entry with `id: null` shows a marked empty slot.
//
// id      the YouTube video id, e.g. 'zXtr_hPnX5g'
// line    one sentence the student really says in the video (shown in quotation marks)
// title   OR a plain title, for a video that is not a student speaking
// length  e.g. '2 min'
const wide = () => ({ id: null, name: null, course: null, line: null, title: null, length: null })

export const reviews = [
  // Mohsin Bin Javed explains the method he trains his students with
  { ...wide(), id: 'qYrY0510iJM', name: 'Mohsin Bin Javed', course: 'communication-mastery', title: 'The method behind every class', length: '17 min' },
  wide(),
  wide(),
]
