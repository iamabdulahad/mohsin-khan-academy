import { useEffect, useRef, useState } from 'react'
import { gsap, useGSAP } from '../lib/gsap.js'
import { program } from '../config/program.js'
import DemoTag from './DemoTag.jsx'

const SECONDS = 7 // how long each story stays before the next one
const LINE_Y = [17, 50, 83] // where the three students on each side sit, in % of the height

const first = (name) => name.split(' ')[0]

function Face({ story, className }) {
  return story.photo
    ? <img src={story.photo} alt="" loading="lazy" className={`${className} object-cover`} />
    : <span className={`${className} grid place-items-center bg-sky font-extrabold`} aria-hidden="true">{story.name[0]}</span>
}

// Three students on one side of the card, each joined to it by a curved line
function Side({ side, items, active, onPick }) {
  return (
    <div className={`deck-side deck-${side}`}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {items.map(({ index }, i) => {
          const y = LINE_Y[i]
          const end = 50 + (y - 50) * 0.35
          return <path key={index} data-on={index === active} vectorEffect="non-scaling-stroke" d={`M20 ${y} H62 C86 ${y} 78 ${end} 100 ${end}`} />
        })}
      </svg>
      <ul>
        {items.map(({ story, index }, i) => (
          <li key={index} style={{ top: `${LINE_Y[i]}%` }}>
            <button type="button" onClick={() => onPick(index)} aria-pressed={index === active} className="deck-pill">
              <Face story={story} className="deck-face" />
              <span className="deck-label">{story.result}</span>
            </button>
            <span className="deck-who">{first(story.name)}, {story.demo ? 'demo' : story.work}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

// One story at a time in the middle. It moves on by itself until someone picks a story.
export default function StoryDeck({ stories }) {
  const root = useRef(null)
  const timer = useRef(null)
  const started = useRef(false)
  const [active, setActive] = useState(0)
  const [auto, setAuto] = useState(stories.length > 1)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setAuto(false)
  }, [])

  const step = (by) => setActive((now) => (now + by + stories.length) % stories.length)
  const pick = (index) => { setAuto(false); setActive(index) }

  useGSAP(() => {
    if (started.current) {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // The next card comes up from the pile and its photo swings into place
        gsap.fromTo('.deck-card[data-on="true"]', { y: 26, scale: 0.96 }, { y: 0, scale: 1, duration: 0.5, ease: 'power3.out' })
        gsap.fromTo('.deck-card[data-on="true"] .deck-photo', { rotate: 16, y: -24 }, { rotate: 5, y: 0, duration: 0.7, ease: 'back.out(1.8)' })
      })
    }
    started.current = true
  }, { scope: root, dependencies: [active], revertOnUpdate: true })

  useGSAP(() => {
    if (!auto) return
    timer.current = gsap.fromTo('.deck-bar[data-now="true"] > span', { scaleX: 0 }, {
      scaleX: 1,
      duration: SECONDS,
      ease: 'none',
      onComplete: () => step(1),
      scrollTrigger: { trigger: '.deck-pile', start: 'top 85%', end: 'bottom 15%', toggleActions: 'play pause resume pause' },
    })
  }, { scope: root, dependencies: [active, auto], revertOnUpdate: true })

  // Reading takes time: the timer waits while the pointer or keyboard is on the card
  const hold = () => { if (auto) timer.current?.pause() }
  const release = () => { if (auto) timer.current?.play() }

  const around = stories.slice(0, 6).map((story, index) => ({ story, index }))

  return (
    <div ref={root} className="deck">
      <Side side="left" items={around.filter(({ index }) => index % 2 === 0)} active={active} onPick={pick} />

      <div className="deck-pile" onMouseEnter={hold} onMouseLeave={release} onFocus={hold} onBlur={release}>
        <div className="deck-cards" aria-live={auto ? 'off' : 'polite'}>
          {stories.map((story, i) => (
            <article key={story.name} data-on={i === active} inert={i !== active} className="deck-card">
              <div className="deck-photo">
                <Face story={story} className="deck-picture" />
                <p>{first(story.name)}</p>
              </div>
              <p className="text-xl font-extrabold leading-tight">{story.name}{story.demo && <DemoTag />}</p>
              <p className="mt-1 text-ink-soft">{story.work}</p>
              <h2 className="deck-result">{story.result}</h2>
              <p className="deck-text">{story.text}</p>
            </article>
          ))}
        </div>
        <div className="deck-bars" aria-hidden="true">
          {stories.map((story, i) => (
            <span key={i} className="deck-bar" data-now={i === active} data-done={i < active || (i === active && !auto)}><span /></span>
          ))}
        </div>
        <div className="deck-foot">
          <p className="rounded-full bg-mist px-4 py-1.5 font-semibold text-sky-deep">{program.kind}</p>
          {stories.length > 1 && (
            <div className="flex gap-2">
              <button type="button" onClick={() => pick((active - 1 + stories.length) % stories.length)} aria-label="Previous story" className="deck-arrow"><svg viewBox="0 0 10 16" width="10" height="16" aria-hidden="true"><path d="M8 2 2 8l6 6" /></svg></button>
              <button type="button" onClick={() => pick((active + 1) % stories.length)} aria-label="Next story" className="deck-arrow"><svg viewBox="0 0 10 16" width="10" height="16" aria-hidden="true"><path d="m2 2 6 6-6 6" /></svg></button>
            </div>
          )}
        </div>
      </div>

      <Side side="right" items={around.filter(({ index }) => index % 2 === 1)} active={active} onPick={pick} />
    </div>
  )
}
