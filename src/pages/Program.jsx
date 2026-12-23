import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap.js'
import { program } from '../config/program.js'
import { site } from '../config/site.js'
import { useBatchLine } from '../lib/useBatchLine.js'
import Seo from '../components/Seo.jsx'
import Portrait from '../components/Portrait.jsx'
import ProgramCard from '../components/ProgramCard.jsx'
import Compare from '../components/Compare.jsx'
import Questions from '../components/Questions.jsx'

export default function Program() {
  const root = useRef(null)
  const batch = useBatchLine()

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.timeline({ defaults: { ease: 'power3.out' } })
        .fromTo('.program-head .portrait img', { xPercent: 12 }, { xPercent: 0, duration: 0.9 })
        .fromTo('.program-words > *', { y: 28, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.6, stagger: 0.08 }, 0)
    })
  }, { scope: root })

  return (
    <div ref={root}>
      <Seo title={`${program.kind} | ${site.name}`} description={program.summary} path="/program/" />

      {/* Kept low, so the program itself is already in view as the page opens */}
      <header className="program-head wrap relative pt-3">
        <Portrait className="min-h-56 bg-sun nav:min-h-80" imgClass="w-[min(46vw,13rem)] nav:w-[21rem]" />
        <div className="program-words absolute inset-y-0 left-0 grid max-w-[62%] content-center px-[calc(clamp(1.25rem,4vw,4rem)+1.25rem)] pt-3 nav:max-w-[60%] nav:px-[calc(clamp(1.25rem,4vw,4rem)+3rem)]">
          <h1 className="text-3xl font-extrabold leading-none tracking-tight min-[30rem]:text-4xl nav:text-7xl">{program.kind}</h1>
          <p className="mt-4 font-semibold nav:text-xl">{batch}</p>
        </div>
      </header>

      <section aria-label="The program" className="wrap pb-20 pt-5 nav:pb-28 nav:pt-6">
        <ProgramCard />
      </section>

      <Compare />
      <Questions />
    </div>
  )
}
