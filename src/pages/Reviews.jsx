import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap.js'
import { voiceClip } from '../lib/voiceClip.js'
import { COVER } from '../lib/covers.js'
import { reels, reviews } from '../config/reviews.js'
import { findCourse } from '../config/courses.js'
import Seo from '../components/Seo.jsx'
import { site, whatsappLink } from '../config/site.js'
import Reels from '../components/Reels.jsx'
import Video from '../components/Video.jsx'

const COLOURS = ['sky', 'sun', 'ink']

// Search engines skip this page until every empty slot is filled or deleted
const hasPlaceholders = reels.some((reel) => !reel.src) || reviews.some((review) => !review.id)

const [featured, ...others] = reviews

function ReviewVideo({ review }) {
  const { id, name, length } = review
  return (
    <div className="review-video">
      {id
        ? <Video id={id} title={`Review by ${name}`} length={length} showTitle={false} />
        : (
          <div className={`grid aspect-video content-end rounded-xl p-4 nav:p-6 ${COVER[COLOURS[reviews.indexOf(review) % COLOURS.length]]}`}>
            <p className="font-bold">Placeholder</p>
            <p>Wide review video</p>
          </div>
        )}
    </div>
  )
}

function ReviewText({ review, large = false }) {
  const { name, course, line } = review
  return (
    <div className={large ? '' : 'mt-4'}>
      <p className={large ? 'text-3xl font-extrabold leading-tight tracking-tight nav:text-5xl' : 'text-lg font-semibold leading-snug'}>
        {line ? `“${line}”` : 'One sentence from the student’s video'}
      </p>
      <p className={large ? 'mt-6 text-lg' : 'mt-2'}>
        <b>{name ?? 'Student name'}</b>
        <span className="block text-ink-soft">{findCourse(course)?.name ?? 'Course name'}</span>
      </p>
    </div>
  )
}

export default function Reviews() {
  const root = useRef(null)

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const videos = gsap.utils.toArray('.review-video', root.current)
      videos.forEach((video, i) => {
        // Each video starts as a voice recording, then opens into the picture
        const voice = { open: 0 }
        const draw = () => { video.style.clipPath = voiceClip(voice.open, i) }
        draw()
        gsap.to(voice, {
          open: 1,
          onUpdate: draw,
          ease: 'none',
          scrollTrigger: { trigger: video, start: 'top 92%', end: 'top 48%', scrub: 0.5 },
        })
      })
      return () => videos.forEach((video) => { video.style.clipPath = '' })
    })
  }, { scope: root })

  return (
    <div ref={root} className="pb-24 nav:pb-36">
      <Seo title={`Student video reviews | ${site.name}`} description="Students of Mohsin Khan Academy talk about learning to speak English, in their own videos." path="/reviews/" hidden={hasPlaceholders} />

      <header className="wrap pb-12 pt-12 nav:pb-16 nav:pt-20">
        <h1 className="section-title max-w-[12ch] nav:text-[clamp(4rem,7.4vw,7rem)]!">Hear how they speak now.</h1>
        <p className="mt-6 max-w-[50ch] text-lg leading-relaxed text-ink-soft">Every review here is a video, so you can listen to the student and decide for yourself.</p>
      </header>

      {reels.length > 0 && <Reels reels={reels} />}

      {featured && (
        <section aria-label="Featured review" className="wrap mt-20 nav:mt-28 grid gap-8 nav:grid-cols-[1.9fr_1fr] nav:items-end nav:gap-12">
          <ReviewVideo review={featured} />
          <ReviewText review={featured} large />
        </section>
      )}

      {others.length > 0 && (
        <section aria-label="More reviews" className="mt-20 nav:mt-28">
          <ul className="wrap grid gap-x-10 gap-y-12 sm:grid-cols-2">
            {others.map((review, i) => <li key={review.id ?? i}><ReviewVideo review={review} /><ReviewText review={review} /></li>)}
          </ul>
        </section>
      )}

      <div className="wrap mt-20 nav:mt-32">
        <div className="flex flex-wrap items-center justify-between gap-6 border-t-2 border-ink pt-8">
          <div>
            <h2 className="max-w-[26ch] text-2xl font-bold leading-snug">Studied with us? Send your own video.</h2>
            <p className="mt-2 max-w-[48ch] text-ink-soft">We only show a video here after the student agrees.</p>
          </div>
          <a href={whatsappLink('Hello, I am a student and I want to send a video review.')} target="_blank" rel="noreferrer" className="btn btn-sun">Send on WhatsApp</a>
        </div>
      </div>
    </div>
  )
}
