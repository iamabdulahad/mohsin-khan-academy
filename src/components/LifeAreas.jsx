import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap.js'
import { areas } from '../config/areas.js'

export default function LifeAreas() {
  const root = useRef(null)

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add({ wide: '(min-width: 56.25rem) and (prefers-reduced-motion: no-preference)', small: '(max-width: 56.24rem) and (prefers-reduced-motion: no-preference)' }, ({ conditions }) => {
      if (conditions.wide) {
        // The three areas start level, then rise into steps: each one lifts you a little higher
        gsap.fromTo('.areas', { '--rise': 0 }, {
          '--rise': 1,
          ease: 'none',
          scrollTrigger: { trigger: '.areas', start: 'top 85%', end: 'top 25%', scrub: 0.5 },
        })
      }
      gsap.utils.toArray('.area-bar', root.current).forEach((bar) => {
        gsap.fromTo(bar, { scaleX: 0 }, {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: { trigger: bar, start: conditions.wide ? 'top 92%' : 'top 95%', end: conditions.wide ? 'top 45%' : 'top 60%', scrub: 0.4 },
        })
      })
    })
  }, { scope: root })

  return (
    <section ref={root} className="bg-mist py-20 nav:py-32">
      <div className="wrap">
        <h2 className="section-title max-w-[14ch]">Three parts of life, changed together.</h2>
        <ol className="areas mt-12 nav:mt-6">
          {areas.map(({ id, name, text }, i) => (
            <li key={id} className="area" style={{ '--i': i }}>
              <span className="area-bar" aria-hidden="true" />
              <h3 className="mt-6 text-3xl font-extrabold leading-tight tracking-tight min-[72rem]:text-4xl">{name}</h3>
              <p className="mt-3 max-w-[38ch] text-lg leading-relaxed text-ink-soft">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
