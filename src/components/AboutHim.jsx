import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap, useGSAP } from '../lib/gsap.js'
import { site } from '../config/site.js'
import Portrait from './Portrait.jsx'

// Home, second section: his photo, his name and who he is
export default function AboutHim() {
  const root = useRef(null)

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // The frame opens from the bottom while he steps up into it
      gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: '.portrait', start: 'top 92%', end: 'top 40%', scrub: 0.5 } })
        .fromTo('.portrait', { clipPath: 'inset(35% 0% 0% 0% round 1.5rem)' }, { clipPath: 'inset(0% 0% 0% 0% round 1.5rem)' })
        .fromTo('.portrait img', { yPercent: 14 }, { yPercent: 0 }, 0)
    })
  }, { scope: root })

  return (
    <section ref={root} className="bg-paper py-20 nav:py-32">
      <div className="wrap grid gap-10 nav:grid-cols-[1fr_1.1fr] nav:items-center nav:gap-20">
        <Portrait className="bg-sky pt-10" />
        <div>
          <p className="font-semibold text-sky-deep">Meet your mentor</p>
          <h2 className="section-title mt-3">{site.name}</h2>
          <div className="mt-6 grid max-w-[56ch] gap-4 text-lg leading-relaxed text-ink-soft">
            <p>Mohsin sir is a speaker, educator and mentor from Bhopal. His work has one focus: helping people change their lives.</p>
            <p>He once had no direction himself. Money was short and he moved through 15 to 16 rented homes. He changed his surroundings, started learning and stayed consistent.</p>
            <p>Today he teaches people to communicate well, live by their values and build something of their own.</p>
          </div>
          <p className="mt-8 flex items-baseline gap-4">
            <b className="text-6xl font-extrabold tracking-tight nav:text-7xl">{site.livesChanged}</b>
            <span className="text-xl font-semibold">lives changed</span>
          </p>
          <Link to="/about" className="btn btn-line mt-8">Read his story</Link>
        </div>
      </div>
    </section>
  )
}
