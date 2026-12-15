import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap, useGSAP } from '../lib/gsap.js'
import { guidance } from '../config/guidance.js'
import { COVER } from '../lib/covers.js'

export default function BeyondEnglish() {
  const root = useRef(null)

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // "English" gets a plus sign, and the two other kinds of help open out from it
      gsap.fromTo('.plus-sign', { rotate: -90, scale: 0 }, {
        rotate: 0, scale: 1, ease: 'back.out(2)',
        scrollTrigger: { trigger: '.beyond-title', start: 'top 80%', end: 'top 55%', scrub: 0.5 },
      })
      gsap.utils.toArray('.guide-card', root.current).forEach((card) => {
        gsap.fromTo(card, { clipPath: 'inset(0% 50% 0% 50% round 1.25rem)' }, {
          clipPath: 'inset(0% 0% 0% 0% round 1.25rem)',
          ease: 'none',
          scrollTrigger: { trigger: card, start: 'top 90%', end: 'top 50%', scrub: 0.5 },
        })
      })
    })
  }, { scope: root })

  return (
    <section ref={root} className="bg-mist py-24 nav:py-36">
      <div className="wrap">
        <h2 className="beyond-title section-title max-w-[15ch]">
          Not just English<span className="plus-sign ml-[0.2em] inline-block text-sky-deep">+</span>
        </h2>
        <p className="mt-5 max-w-[56ch] text-lg leading-relaxed text-ink-soft">
          Mohsin sir also helps with your career and with content creation: what to do, how to do it and how to keep going.
        </p>
        <div className="mt-12 grid gap-6 nav:mt-16 nav:grid-cols-2 nav:gap-8">
          {guidance.map(({ id, name, summary, cover, topics }) => (
            <article key={id} className={`guide-card rounded-[1.25rem] p-7 nav:p-10 ${COVER[cover]}`}>
              <h3 className="text-3xl font-extrabold leading-tight tracking-tight nav:text-5xl">{name}</h3>
              <p className="mt-4 max-w-[44ch] text-lg leading-relaxed">{summary}</p>
              <ul className="mt-6">
                {topics.map((topic) => <li key={topic} className="border-t-2 border-ink/20 py-3 text-lg font-semibold">{topic}</li>)}
              </ul>
              <Link to="/consultation" className="btn mt-7 bg-ink text-paper hover:bg-paper hover:text-ink">
                Book a consultation<span className="sr-only">: {name}</span>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
