// Only add a review when the student has agreed to be on the website.

// Vertical student videos, shown as a strip of reels that scrolls sideways.
// PLACEHOLDERS: every reel with `src: null` shows a marked empty card.
//
// src     the video file, e.g. '/reels/student-1.mp4' (put the files in /public/reels)
// poster  optional picture shown before the video loads, e.g. '/reels/student-1.webp'
// name    the student's name
// course  a course id from courses.js, e.g. 'communication-mastery'
const reel = () => ({ src: null, poster: null, name: null, course: null })

export const reels = [reel(), reel(), reel(), reel(), reel(), reel(), reel(), reel()]

// Wide review videos from YouTube. The first one is shown large.
// PLACEHOLDERS: every entry with `id: null` shows a marked empty slot.
//
// id      the YouTube video id, e.g. 'zXtr_hPnX5g'
// line    one sentence the student really says in the video
// length  e.g. '2 min'
const wide = () => ({ id: null, name: null, course: null, line: null, length: null })

export const reviews = [wide(), wide(), wide()]
