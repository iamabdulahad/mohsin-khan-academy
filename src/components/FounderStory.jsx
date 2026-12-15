import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap, useGSAP } from '../lib/gsap.js'
import Video from './Video.jsx'
import { site } from '../config/site.js'
import { videos } from '../config/videos.js'

export default function FounderStory() {
  const root = useRef(null)

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo('.underline-pen', { clipPath: 'inset(-20% 100% -20% 0%)' }, {
        clipPath: 'inset(-20% 0% -20% 0%)',
        ease: 'none',
        scrollTrigger: { trigger: '.founder-title', start: 'top 75%', end: 'top 35%', scrub: 0.5 },
      })
    })
  }, { scope: root })

  return (
    <section ref={root} className="bg-sun py-24 text-ink nav:py-36">
      <div className="wrap grid gap-12 nav:grid-cols-[1.1fr_1fr] nav:items-center nav:gap-16">
        <div>
          <h2 className="founder-title section-title max-w-[13ch]">
            He kept one thing:{' '}
            <span className="relative inline-block">
              consistency.
              <svg viewBox="0 0 300 14" preserveAspectRatio="none" aria-hidden="true" className="underline-pen absolute inset-x-0 -bottom-2 h-3 w-full" style={{ clipPath: 'inset(-20% 0% -20% 0%)' }}>
                <path d="M2 9 C60 2 110 13 160 7 S260 3 298 8" fill="none" stroke="#0B2239" strokeWidth="5" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
              </svg>
            </span>
          </h2>
          <div className="mt-8 grid max-w-[54ch] gap-4 text-lg leading-relaxed">
            <p>Mohsin Bin Javed has spoken openly about a time with no direction, money troubles and people who let him down.</p>
            <p>He kept learning and kept showing up, and has now trained <b>{site.trained}</b>. In October 2026 he opened his own academy in Bhopal, to help others find their voice and grow as people.</p>
          </div>
          <Link to="/about" className="btn mt-8 bg-ink text-paper hover:bg-paper hover:text-ink">About the academy</Link>
        </div>
        <Video {...videos.story} />
      </div>
    </section>
  )
}
