import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap.js'
import { areas } from '../config/areas.js'
import Video from './Video.jsx'

export default function LifeAreas() {
  const root = useRef(null)

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add({ wide: '(min-width: 56.25rem) and (prefers-reduced-motion: no-preference)', small: '(max-width: 56.24rem) and (prefers-reduced-motion: no-preference)' }, ({ conditions }) => {
      if (conditions.wide) {
        // The four areas start level, then rise into steps: each one lifts you a little higher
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
    <section ref={root} className="bg-paper py-24 nav:py-36">
      <div className="wrap">
        <h2 className="section-title max-w-[13ch]">Change more than your English.</h2>
        <p className="mt-5 max-w-[54ch] text-lg leading-relaxed text-ink-soft">
          Mohsin sir’s focus is changing lives. Language is one part of it. These are the four things he helps with.
        </p>
        <ol className="areas mt-12 nav:mt-6">
          {areas.map(({ id, name, text, video }, i) => (
            <li key={id} className="area" style={{ '--i': i }}>
              <span className="area-bar" aria-hidden="true" />
              <p className="mt-5 font-semibold text-sky-deep">0{i + 1}</p>
              <h3 className="mt-1 text-2xl font-extrabold leading-tight tracking-tight min-[72rem]:text-3xl">{name}</h3>
              <p className="mt-2 leading-relaxed text-ink-soft">{text}</p>
              <div className="mt-5"><Video {...video} /></div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
