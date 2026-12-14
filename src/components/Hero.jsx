import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap, ScrollTrigger, useGSAP } from '../lib/gsap.js'
import { clamp01, drawWave, settledAt } from '../lib/voiceWave.js'
import { useBatchLine } from '../lib/useBatchLine.js'
import { site, whatsappLink } from '../config/site.js'

const LINES = ['Speak English', 'without', 'hesitation.']

const STEPS = [
  { name: 'Listen', text: 'Hear how a real sentence sounds.', spoken: '“I… um… I am wanting to… say…”' },
  { name: 'Memorize', text: 'Repeat it until it feels like yours.', spoken: '“I want to… say something.”' },
  { name: 'Perform', text: 'Say it out loud, in front of people.', spoken: '“Let me tell you what I think.”' },
]

// Each letter starts at its own light, uneven weight and ends bold and even
const startWeight = (i) => 300 + ((i * 73) % 7) * 34
const END_WEIGHT = 800

function Chars({ text, from }) {
  return [...text].map((char, i) => <span key={i} className="char" style={{ '--start': startWeight(from + i) }}>{char}</span>)
}

export default function Hero() {
  const root = useRef(null)
  const canvas = useRef(null)
  const batch = useBatchLine()

  useGSAP(() => {
    const el = root.current
    const band = canvas.current.parentElement
    const ctx = canvas.current.getContext('2d')
    const chars = gsap.utils.toArray('.char', el)
    const steps = gsap.utils.toArray('.step', el)
    const spoken = gsap.utils.toArray('.spoken > *', el)
    const state = { progress: 0, title: 0 }
    const size = { width: 0, height: 0 }

    const render = (time) => {
      if (size.width) drawWave(ctx, { ...size, time, progress: state.progress, lines: size.width > 900 ? 7 : 4 })
    }
    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      size.width = band.clientWidth
      size.height = band.clientHeight
      canvas.current.width = size.width * ratio
      canvas.current.height = size.height * ratio
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      render(gsap.ticker.time)
    }
    const setTitle = () => chars.forEach((char, i) => {
      const k = settledAt(i / chars.length, state.title)
      char.style.setProperty('--w', Math.round(startWeight(i) + (END_WEIGHT - startWeight(i)) * k))
    })
    const setSteps = () => {
      const active = Math.min(2, Math.floor(state.progress * 3))
      steps.forEach((step, i) => {
        step.dataset.on = i === active
        step.style.setProperty('--fill', clamp01(state.progress * 3 - i))
      })
      spoken.forEach((line, i) => { line.dataset.on = i === active })
    }

    const observer = new ResizeObserver(resize)
    observer.observe(band)
    resize()

    const mm = gsap.matchMedia()
    mm.add({
      pinned: '(min-width: 56.25rem) and (min-height: 700px) and (prefers-reduced-motion: no-preference)',
      flowing: '((max-width: 56.24rem) or (max-height: 699px)) and (prefers-reduced-motion: no-preference)',
      still: '(prefers-reduced-motion: reduce)',
      phone: '(max-width: 56.24rem)',
    }, ({ conditions }) => {
      if (conditions.still) {
        state.progress = 1
        state.title = 1
        setTitle()
        setSteps()
        render(0)
        return undefined
      }

      state.progress = 0
      state.title = 0
      setTitle()
      setSteps()

      if (conditions.pinned) {
        gsap.timeline({
          onUpdate: () => { setTitle(); setSteps() },
          // Measured before anything below it, because the pin adds height to the page
          scrollTrigger: { trigger: el, start: 'top 72px', end: '+=130%', pin: true, scrub: 0.5, refreshPriority: 1 },
        })
          .to(state, { progress: 1, title: 1, duration: 1, ease: 'none' })
          .to({}, { duration: 0.15 }) // hold the finished, confident wave for a moment
      } else {
        // On phones nothing is pinned: the title settles by itself and the wave follows the scroll
        gsap.to(state, { title: 1, duration: 1.6, delay: 0.3, ease: 'power1.inOut', onUpdate: setTitle })
        gsap.to(state, {
          progress: 1,
          ease: 'none',
          onUpdate: setSteps,
          // On phones the wave sits under the steps, so it starts and ends lower on the screen
          scrollTrigger: conditions.phone
            ? { trigger: band, start: 'clamp(top 92%)', end: 'top 40%', scrub: 0.4 }
            : { trigger: band, start: 'clamp(top 70%)', end: 'top 12%', scrub: 0.4 },
        })
      }

      // The wave only moves while it can be seen
      const view = ScrollTrigger.create({
        trigger: el,
        start: 'top bottom',
        end: conditions.pinned ? '+=330%' : 'bottom top',
        onToggle: ({ isActive }) => (isActive ? gsap.ticker.add(render) : gsap.ticker.remove(render)),
      })
      gsap.ticker.add(render)
      return () => { view.kill(); gsap.ticker.remove(render) }
    })

    return () => observer.disconnect()
  }, { scope: root })

  let index = 0
  const line = (text) => { const from = index; index += text.length; return <Chars text={text} from={from} /> }

  return (
    <section ref={root} className="hero overflow-hidden bg-paper">
      <div className="hero-top wrap pt-6 nav:pt-8">
        <h1 className="hero-title">
          <span className="sr-only">Speak English without hesitation.</span>
          <span aria-hidden="true">
            <span className="line block">{line(LINES[0])}</span>
            <span className="line block sm:inline-block">{line(LINES[1])}</span>
            <span className="hidden sm:inline"> </span>
            <span className="line block sm:inline-block">{line(LINES[2])}</span>
          </span>
        </h1>
      </div>

      <div className="hero-intro wrap mt-6 grid gap-5 nav:gap-4">
        <div>
          <p className="max-w-[56ch] nav:max-w-[min(56ch,50vw)] text-lg leading-relaxed text-ink-soft">
            Spoken English with Mohsin Khan, who has trained {site.trained}.<span className="max-sm:hidden"> In Bhopal and online.</span>
          </p>
          <p className="mt-2 font-semibold text-sky-deep">{batch}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link to="/courses" className="btn btn-sun">See courses</Link>
          <a href={whatsappLink()} target="_blank" rel="noreferrer" className="btn btn-line max-sm:hidden">Ask on WhatsApp</a>
        </div>
      </div>

      <div className="hero-stage relative mt-4 min-h-0">
        <div className="hero-wave"><canvas ref={canvas} aria-hidden="true" className="block size-full" /></div>
        <img {...site.photo} className="hero-photo" fetchPriority="high" />
      </div>

      <div className="relative bg-mist">
        <div className="hero-steps wrap pb-8 pt-5">
        <div className="spoken mb-5 text-xl font-medium nav:text-2xl" aria-hidden="true">
          {STEPS.map(({ name, spoken }, i) => <p key={name} data-on={i === 0}>{spoken}</p>)}
        </div>
        <ol className="grid grid-cols-3 gap-3 sm:gap-8">
          {STEPS.map(({ name, text }, i) => (
            <li key={name} className="step" data-on={i === 0}>
              <span className="mb-3 block h-1 overflow-hidden rounded-full bg-paper"><span className="step-fill block h-full bg-sky" /></span>
              <span className="block font-bold sm:text-lg">{name}</span>
              <span className="block leading-snug max-sm:sr-only">{text}</span>
            </li>
          ))}
        </ol>
        </div>
      </div>
    </section>
  )
}
