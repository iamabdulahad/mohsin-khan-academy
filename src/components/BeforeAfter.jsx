import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap.js'

// Two cards: life before, and life after sliding over its edge
export default function BeforeAfter({ title, before, after, note, children }) {
  const root = useRef(null)

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add({ wide: '(min-width: 56.25rem) and (prefers-reduced-motion: no-preference)', small: '(max-width: 56.24rem) and (prefers-reduced-motion: no-preference)' }, ({ conditions: { wide } }) => {
      gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: '.shift', start: 'top 85%', end: 'top 35%', scrub: 0.5 } })
        .fromTo('.shift-after', wide ? { xPercent: 24 } : { y: 70 }, wide ? { xPercent: 0 } : { y: 0 })
        .fromTo('.shift-before', { scale: 1 }, { scale: 0.96 }, 0)
    })
  }, { scope: root })

  return (
    <section ref={root} className="overflow-x-clip bg-paper py-20 nav:py-32">
      <div className="wrap">
        <h2 className="section-title mx-auto max-w-[18ch] text-center">{title}</h2>
        <div className="shift mt-10 nav:mt-14">
          <div className="shift-card shift-before bg-mist">
            <h3 className="text-2xl font-extrabold tracking-tight nav:text-3xl">Before</h3>
            <ul className="mt-4 text-ink-soft">{before.map((line) => <li key={line}><span className="compare-mark bg-paper" aria-hidden="true">✕</span>{line}</li>)}</ul>
          </div>
          <div className="shift-card shift-after relative bg-sky">
            <h3 className="text-2xl font-extrabold tracking-tight nav:text-3xl">After</h3>
            <ul className="mt-4">{after.map((line) => <li key={line}><span className="compare-mark bg-sun" aria-hidden="true">✓</span>{line}</li>)}</ul>
          </div>
        </div>
        {note && <p className="mx-auto mt-8 max-w-[56ch] text-center text-ink-soft">{note}</p>}
        {children}
      </div>
    </section>
  )
}
