import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import App from './App.jsx'
import { courses } from './config/courses.js'
import { topics } from './config/library.js'
import { reels, reviews } from './config/reviews.js'
import { site } from './config/site.js'

// Used only while building: scripts/prerender.js turns each of these into a finished HTML page
export const pages = ['/', '/courses/', ...courses.map(({ id }) => `/courses/${id}/`), '/consultation/', '/reviews/', '/videos/', ...topics.map(({ id }) => `/videos/${id}/`), '/about/', '/contact/']
export const url = site.url

export const render = (path) => renderToString(<StaticRouter location={path}><App /></StaticRouter>)

export const unfinished = [
  !site.url && 'Website address (site.js)',
  !site.logo && 'Logo (site.js)',
  !site.consultation.price && 'Consultation price and length (site.js)',
  ...courses.filter((course) => !course.buyLink).map((course) => `Price and payment link: ${course.name} (courses.js)`),
  reels.some((reel) => !reel.src && !reel.instagram) && `${reels.filter((reel) => !reel.src && !reel.instagram).length} empty reels (reviews.js)`,
  reviews.some((review) => !review.id) && `${reviews.filter((review) => !review.id).length} empty wide reviews (reviews.js)`,
].filter(Boolean)
