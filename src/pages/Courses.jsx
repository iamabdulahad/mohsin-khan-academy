import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { gsap, useGSAP } from '../lib/gsap.js'
import { courses } from '../config/courses.js'
import { guidance } from '../config/guidance.js'
import { videos } from '../config/videos.js'
import { useBatchLine } from '../lib/useBatchLine.js'
import { site, whatsappLink } from '../config/site.js'
import Seo from '../components/Seo.jsx'
import Questions from '../components/Questions.jsx'
import VideoPlayer from '../components/VideoPlayer.jsx'

const course = courses[0]
const { consultation } = site

// Every card: a video to watch, a few tags, the price and where to go next
const cards = [
  {
    id: course.id,
    badge: 'Live classes',
    name: course.name,
    line: `${course.facts.map(([, value]) => value).join(' · ')}. In Bhopal or online.`,
    video: videos.mastery,
    tags: ['Daily speaking', 'Topic-based', 'Personality'],
    price: course.price ?? 'Ask on WhatsApp',
    details: { to: `/courses/${course.id}`, label: 'Check course' },
    action: course.buyLink ? { href: course.buyLink, label: 'Buy now' } : null,
  },
  {
    id: 'consultation',
    badge: 'One-to-one',
    name: 'One-to-one Consultation',
    line: 'A private call with Mohsin sir about your career, content, communication or personal life.',
    video: videos.story,
    tags: ['Career', 'Content', 'Personal life'],
    price: consultation.price ?? 'Shown when you book',
    details: { to: '/consultation', label: 'Check details' },
    action: { href: consultation.bookLink, label: 'Book a call' },
  },
  ...guidance.map((item) => ({
    id: item.id,
    badge: 'In the consultation',
    name: item.name,
    line: item.summary,
    video: item.id === 'career' ? videos.client : videos.content,
    tags: item.id === 'career' ? ['Direction', 'Skills', 'Job or business'] : ['What to make', 'On camera', 'Consistency'],
    price: 'Part of the consultation',
    details: { to: '/consultation', label: 'Check details' },
    action: null,
  })),
]

// What makes the academy different. Each pair is one row of the comparison.
const compare = [
  ['You speak from the first class, every day', 'Weeks of grammar rules before you speak'],
  ['Real topics you can use at work and at home', 'Textbook sentences you never use'],
  ['Confidence and personality, not only words', 'Only vocabulary and tenses'],
  ['Help with career and content creation too', 'English only, nothing after class'],
  ['A mentor who knows your goals', 'A big class where nobody knows you'],
]

function Card({ card, onPlay }) {
  return (
    <article className="offer">
      <button type="button" onClick={(event) => onPlay({ video: card.video, from: event.currentTarget })} className="offer-thumb group" aria-label={`Play video: ${card.video.title}`}>
        <img src={`/thumbs/${card.video.id}.webp`} alt="" width="1280" height="720" loading="lazy" />
        <span className="offer-play" aria-hidden="true">
          <svg viewBox="0 0 12 14" width="18" height="21"><path d="M0 0 12 7 0 14z" fill="currentColor" /></svg>
        </span>
        <span className="offer-badge">{card.badge}</span>
      </button>

      <ul className="mt-5 flex flex-wrap gap-2" aria-label="Topics">
        {card.tags.map((tag) => <li key={tag} className="rounded-full bg-mist px-3 py-1 text-sm font-semibold">{tag}</li>)}
      </ul>
      <h2 className="mt-4 text-2xl font-extrabold leading-tight tracking-tight nav:text-3xl">
        <Link to={card.details.to} className="hover:underline">{card.name}</Link>
      </h2>
      <p className="mt-2 leading-relaxed text-ink-soft">{card.line}</p>

      <div className="mt-auto flex flex-wrap items-end justify-between gap-4 pt-6">
        <p>
          <span className="block text-sm font-semibold text-ink-soft">Price</span>
          <span className="text-2xl font-extrabold">{card.price}</span>
        </p>
        <div className="flex flex-wrap gap-2">
          {card.action && (
            <a href={card.action.href} target="_blank" rel="noreferrer" className="btn btn-sun">
              {card.action.label}<span className="sr-only">: {card.name}</span>
            </a>
          )}
          <Link to={card.details.to} className="btn btn-line">
            {card.details.label} <span aria-hidden="true">→</span><span className="sr-only">: {card.name}</span>
          </Link>
        </div>
      </div>
    </article>
  )
}

export default function Courses() {
  const root = useRef(null)
  const batch = useBatchLine()
  const [playing, setPlaying] = useState(null)

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // The heading and cards come in as the page opens; each video picture settles into its frame
      gsap.timeline({ defaults: { ease: 'power3.out' } })
        .fromTo('.courses-head > *', { y: 28, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.6, stagger: 0.08 })
        .fromTo('.offer', { y: 60, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.8, stagger: 0.1 }, '-=0.3')
        .fromTo('.offer-thumb img', { scale: 1.18 }, { scale: 1, duration: 1.2, stagger: 0.1 }, '<')

      // Comparison: our side slides in from the left, the usual way from the right
      gsap.utils.toArray('.compare-row').forEach((row) => {
        gsap.timeline({ scrollTrigger: { trigger: row, start: 'top 88%', end: 'top 60%', scrub: 0.5 } })
          .fromTo(row.children[0], { x: -80, autoAlpha: 0 }, { x: 0, autoAlpha: 1, ease: 'none' })
          .fromTo(row.children[1], { x: 80, autoAlpha: 0 }, { x: 0, autoAlpha: 1, ease: 'none' }, 0)
      })
    })
  }, { scope: root })

  return (
    <div ref={root} className="overflow-x-clip">
      <Seo title={`Courses | ${site.name}`} description="The Communication Mastery Program, one-to-one consultation, career guidance and content creation guidance with Mohsin Bin Javed. In Bhopal and online." path="/courses/" />

      {/* A short heading, so the course cards are in view as the page opens */}
      <header className="courses-head wrap grid justify-items-center pb-7 pt-7 text-center nav:pb-9 nav:pt-9">
        <p className="rounded-full bg-sun px-3 py-1 text-xs font-bold uppercase tracking-[0.12em]">Courses</p>
        <h1 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight nav:text-4xl">Learn to speak, live and grow with Mohsin sir</h1>
        <p className="mt-2 font-semibold text-sky-deep">{batch}</p>
      </header>

      <section aria-label="Courses and guidance" className="wrap grid gap-6 pb-24 nav:grid-cols-2 nav:gap-8 nav:pb-32">
        {cards.map((card) => <Card key={card.id} card={card} onPlay={setPlaying} />)}
      </section>

      <section aria-labelledby="compare-title" className="bg-mist py-24 nav:py-32">
        <div className="wrap">
          <div className="grid justify-items-center text-center">
            <p className="rounded-full bg-paper px-4 py-1.5 text-sm font-bold uppercase tracking-[0.12em]">Comparison</p>
            <h2 id="compare-title" className="section-title mt-5 max-w-[16ch]">What makes it different</h2>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-3 text-sm font-bold uppercase tracking-[0.1em] nav:mt-16 nav:gap-6">
            <p className="text-sky-deep">With Mohsin sir</p>
            <p className="text-ink-soft">Usual English classes</p>
          </div>
          <ul className="mt-4 grid gap-3 nav:gap-4">
            {compare.map(([ours, others]) => (
              <li key={ours} className="compare-row grid grid-cols-2 gap-3 nav:gap-6">
                <p className="compare-cell bg-ink text-paper"><span className="compare-mark bg-sun text-ink" aria-hidden="true">✓</span><span className="sr-only">With Mohsin sir: </span>{ours}</p>
                <p className="compare-cell bg-paper text-ink-soft"><span className="compare-mark bg-mist" aria-hidden="true">✕</span><span className="sr-only">Usual classes: </span>{others}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Questions />

      <section className="bg-ink py-20 text-paper nav:py-28">
        <div className="wrap grid justify-items-center gap-8 text-center">
          <h2 className="section-title max-w-[18ch]">Start changing your life today.</h2>
          <div className="flex flex-wrap justify-center gap-3">
            {course.buyLink && <a href={course.buyLink} target="_blank" rel="noreferrer" className="btn btn-sun">Join the course for {course.price}</a>}
            <a href={whatsappLink('Hello, please help me choose the right course.')} target="_blank" rel="noreferrer" className="btn bg-paper/15 hover:bg-paper hover:text-ink">Help me choose</a>
          </div>
        </div>
      </section>

      {playing && <VideoPlayer video={playing.video} from={playing.from} onClose={() => setPlaying(null)} />}
    </div>
  )
}
