import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap.js'

// What makes the program different. Each pair is one row of the comparison.
const ROWS = [
  ['Works on your whole life', 'Teaches one subject'],
  ['You practise from the first class, every day', 'Weeks of theory before you try anything'],
  ['Guided by Islamic values and good manners', 'Only skills, nothing about character'],
  ['Helps you understand business and content creation', 'Nothing about earning'],
  ['A mentor who knows your goals', 'A big class where nobody knows you'],
]

export default function Compare() {
  const root = useRef(null)

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // Our side slides in from the left, the usual way from the right
      gsap.utils.toArray('.compare-row', root.current).forEach((row) => {
        gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: row, start: 'top 88%', end: 'top 60%', scrub: 0.5 } })
          .fromTo(row.children[0], { x: -80, autoAlpha: 0 }, { x: 0, autoAlpha: 1 })
          .fromTo(row.children[1], { x: 80, autoAlpha: 0 }, { x: 0, autoAlpha: 1 }, 0)
      })
    })
  }, { scope: root })

  return (
    <section ref={root} className="overflow-x-clip bg-mist py-20 nav:py-32">
      <div className="wrap">
        <h2 className="section-title mx-auto max-w-[16ch] text-center">What makes it different</h2>
        <div className="mt-10 grid grid-cols-2 gap-3 font-bold nav:mt-14 nav:gap-6 nav:text-xl">
          <p className="text-sky-deep">With Mohsin sir</p>
          <p className="text-ink-soft">Usual courses</p>
        </div>
        <ul className="mt-4 grid gap-3 nav:gap-4">
          {ROWS.map(([ours, others]) => (
            <li key={ours} className="compare-row grid grid-cols-2 gap-3 nav:gap-6">
              <p className="compare-cell bg-ink text-paper"><span className="compare-mark bg-sun text-ink" aria-hidden="true">✓</span><span className="sr-only">With Mohsin sir: </span>{ours}</p>
              <p className="compare-cell bg-paper text-ink-soft"><span className="compare-mark bg-mist" aria-hidden="true">✕</span><span className="sr-only">Usual courses: </span>{others}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
