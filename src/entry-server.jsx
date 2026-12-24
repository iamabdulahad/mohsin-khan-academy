import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import App from './App.jsx'
import { program } from './config/program.js'
import { isRealReel, quotes, reels, stories } from './config/testimonials.js'
import { site } from './config/site.js'
import { videos } from './config/videos.js'
import { ways } from './config/ways.js'

// Used only while building: scripts/prerender.js turns each of these into a finished HTML page
export const pages = ['/', '/program/', `${program.path}/`, '/meet/', '/about/', '/testimonials/', '/contact/']
export const url = site.url

export const render = (path) => renderToString(<StaticRouter location={path}><App /></StaticRouter>)

const empty = (list, isEmpty, label) => {
  const count = list.filter(isEmpty).length
  return count > 0 && `${count} empty ${label} (testimonials.js)`
}

export const unfinished = [
  !site.url && 'Website address (site.js)',
  !site.logo && 'Logo (site.js)',
  !site.consultation.price && 'Meeting price and length (site.js)',
  !videos.meet && 'Video for the Meet page (videos.js)',
  ways.some(({ clip }) => !clip) && 'Short clips for the ways to connect section (ways.js)',
  empty(reels, (reel) => !isRealReel(reel), 'student reels'),
  stories.some(({ demo }) => demo) && 'Demo student stories to replace with real ones (testimonials.js)',
  quotes.some(({ demo }) => demo) && 'Demo written testimonials to replace with real ones (testimonials.js)',
].filter(Boolean)
