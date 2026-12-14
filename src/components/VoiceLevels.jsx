import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap.js'

const LEVELS = [
  { name: 'Your first sentence', text: 'Saying it out loud, even if it comes out broken.', bars: 2 },
  { name: 'Everyday talk', text: 'Answering without translating in your head first.', bars: 4 },
  { name: 'In front of people', text: 'Standing up in class and holding the room.', bars: 6 },
  { name: 'When it counts', text: 'Interviews, presentations and the stage.', bars: 8 },
]

export default function VoiceLevels() {
  const root = useRef(null)

  useGSAP(() => {
    const mm = gsap.matchMedia()
    const motionOk = 'and (prefers-reduced-motion: no-preference)'
    mm.add({ wide: `(min-width: 56.25rem) ${motionOk}`, small: `(max-width: 56.24rem) ${motionOk}` }, ({ conditions }) => {
      // On wide screens all levels rise together in order; on phones each row fills as it arrives
      const light = (bars, trigger, start, end) => gsap.from(bars, {
        opacity: 0.14,
        ease: 'none',
        duration: 0.2,
        stagger: 0.1,
        scrollTrigger: { trigger, start, end, scrub: 0.4 },
      })
      if (conditions.wide) light('.level-bar', '.levels', 'top 80%', 'top 22%')
      else gsap.utils.toArray('.level', root.current).forEach((level) => light(level.querySelectorAll('.level-bar'), level, 'top 88%', 'top 55%'))
    })
  }, { scope: root })

  return (
    <section ref={root} className="bg-paper py-24 nav:py-36">
      <div className="wrap">
        <h2 className="section-title max-w-[15ch]">Turn your voice up, one level at a time.</h2>
        <ol className="levels mt-12 grid gap-10 nav:mt-16 nav:grid-cols-4 nav:items-end nav:gap-8">
          {LEVELS.map(({ name, text, bars }) => (
            <li key={name} className="level">
              <h3 className="text-xl font-bold nav:text-2xl">{name}</h3>
              <p className="mt-1 max-w-[34ch] leading-relaxed text-ink-soft">{text}</p>
              {/* Like a sound meter: sideways on phones, upwards on wide screens */}
              <div className="mt-5 grid grid-flow-col grid-cols-8 gap-1.5 nav:flex nav:flex-col-reverse nav:gap-2" aria-hidden="true">
                {Array.from({ length: bars }, (_, i) => (
                  <span key={i} className={`level-bar h-8 rounded nav:h-7 ${i === bars - 1 ? 'bg-sun' : 'bg-sky'}`} />
                ))}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
