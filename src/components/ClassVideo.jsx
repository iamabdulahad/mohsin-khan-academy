import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap.js'
import Video from './Video.jsx'
import { videos } from '../config/videos.js'

export default function ClassVideo() {
  const root = useRef(null)

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add({ wide: '(min-width: 56.25rem) and (prefers-reduced-motion: no-preference)', small: '(max-width: 56.24rem) and (prefers-reduced-motion: no-preference)' }, ({ conditions }) => {
      gsap.from('.class-video', {
        scale: conditions.wide ? 0.4 : 0.75,
        transformOrigin: '0% 0%',
        ease: 'none',
        scrollTrigger: { trigger: '.class-stage', start: 'top 88%', end: 'top 18%', scrub: 0.4 },
      })
    })
  }, { scope: root })

  return (
    <section ref={root} className="bg-paper py-24 nav:py-36">
      <div className="wrap">
        <h2 className="section-title max-w-[17ch]">Sit in on a real class.</h2>
        <p className="mt-5 max-w-[52ch] text-lg leading-relaxed text-ink-soft">
          Students take turns speaking English in front of the class. This is a full live session.
        </p>
        <div className="class-stage mt-10"><div className="class-video"><Video {...videos.liveClass} /></div></div>
        <div className="mt-10 grid gap-10 sm:grid-cols-2 sm:gap-8">
          <Video {...videos.fluency} />
          <Video {...videos.opening} />
        </div>
      </div>
    </section>
  )
}
