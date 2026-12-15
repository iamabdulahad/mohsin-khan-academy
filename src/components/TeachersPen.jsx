import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap.js'

// Plain strings stay as they are. [wrong, right] pairs get corrected.
const SPEECH = [
  ['Myself', "I'm"], ' Ayesha. I ', ['am coming', 'come'], ' from Bhopal. I ', ['am having', 'have'],
  " two brothers. Yesterday I didn't ", ['went', 'go'], ' to class, but today I will speak.',
]

export default function TeachersPen() {
  const root = useRef(null)

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const pen = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: '.pen-speech', start: 'top 72%', end: 'bottom 50%', scrub: 0.5 },
      })
      gsap.utils.toArray('.fix', root.current).forEach((fix) => {
        pen
          .from(fix.querySelector('.fix-strike'), { scaleX: 0, duration: 0.5 })
          .fromTo(fix.querySelector('del'), { opacity: 1 }, { opacity: 0.55, duration: 0.2 }, '<0.3')
          .fromTo(fix.querySelector('ins'), { clipPath: 'inset(-30% 105% -30% -5%)' }, { clipPath: 'inset(-30% -5% -30% -5%)', duration: 0.7 }, '>')
      })
    })
  }, { scope: root })

  return (
    <section ref={root} className="bg-ink py-24 text-paper nav:py-36">
      <div className="wrap">
        <p className="font-semibold text-sun">For English and communication</p>
        <h2 className="section-title mt-3 max-w-[16ch]">Wrong sentences are welcome here.</h2>
        <p className="pen-speech mt-10 max-w-[30ch] nav:mt-14">
          {SPEECH.map((part, i) => (typeof part === 'string' ? part : (
            <span key={i} className="fix">
              <del>{part[0]}</del>
              <span className="fix-strike" aria-hidden="true" />
              <ins>{part[1]}</ins>
            </span>
          )))}
        </p>
        <p className="mt-10 max-w-[50ch] text-lg leading-relaxed text-paper/80">
          You do not need perfect grammar to begin. You speak, you get feedback, and you say it again, better.
        </p>
      </div>
    </section>
  )
}
