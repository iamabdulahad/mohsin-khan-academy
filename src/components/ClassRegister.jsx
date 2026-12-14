import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap.js'

const MARKS = 60

// For courses with a class every day: an attendance register that fills up with ticks
export default function ClassRegister() {
  const root = useRef(null)

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo('.tick', { clipPath: 'inset(0% 100% 0% 0%)' }, {
        clipPath: 'inset(0% 0% 0% 0%)',
        ease: 'none',
        duration: 0.3,
        stagger: 0.1,
        scrollTrigger: { trigger: '.register', start: 'top 82%', end: 'bottom 62%', scrub: 0.4 },
      })
    })
  }, { scope: root })

  return (
    <section ref={root} className="bg-ink py-24 text-paper nav:py-32">
      <div className="wrap">
        <h2 className="section-title max-w-[14ch]">Two months of showing up.</h2>
        <p className="mt-5 max-w-[50ch] text-lg leading-relaxed text-paper/80">There is a two-hour class every day. Regular attendance makes the difference, so plan your day around it.</p>
        <div className="register mt-12" aria-hidden="true">
          {Array.from({ length: MARKS }, (_, i) => (
            <span key={i}>
              <svg className="tick" viewBox="0 0 24 24" style={{ clipPath: 'inset(0% 0% 0% 0%)', rotate: `${((i * 7) % 5) * 4 - 8}deg` }}>
                <path d="M4 13 C6 15 8 17 9.5 20 C12 13 16 7 21 4" fill="none" stroke="#FFC933" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
