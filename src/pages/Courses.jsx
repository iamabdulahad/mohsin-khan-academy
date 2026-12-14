import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap, useGSAP } from '../lib/gsap.js'
import { buyAction, courses, feeFacts } from '../config/courses.js'
import { COVER, COVER_BUTTON } from '../lib/covers.js'
import { useBatchLine } from '../lib/useBatchLine.js'
import { site, whatsappLink } from '../config/site.js'
import Seo from '../components/Seo.jsx'

export default function Courses() {
  const root = useRef(null)
  const batch = useBatchLine()

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.utils.toArray('.match', root.current).forEach((row, i) => {
        // The student speaks first, then the course answers
        // The first one plays by itself, because it can already be on screen when the page opens
        gsap.timeline(i === 0
          ? { defaults: { ease: 'power2.out' } }
          : { defaults: { ease: 'none' }, scrollTrigger: { trigger: row, start: 'top 88%', end: 'top 42%', scrub: 0.5 } })
          .fromTo(row.querySelector('.need'), { clipPath: 'inset(0% 100% -20% 0%)' }, { clipPath: 'inset(0% 0% -20% 0%)', duration: 0.6 })
          .fromTo(row.querySelector('.reply'), { scale: 0.82, opacity: 0.2 }, { scale: 1, opacity: 1, duration: 0.6 }, 0.35)
      })
    })
  }, { scope: root })

  return (
    <div ref={root} className="overflow-x-clip pb-24 nav:pb-36">
      <Seo title={`Courses | ${site.name}`} description="Spoken English, communication and one-to-one mentorship courses with Mohsin Khan, in Bhopal and online." path="/courses/" />

      <header className="wrap pb-14 pt-12 nav:pb-20 nav:pt-20">
        <h1 className="section-title max-w-[12ch] nav:text-[clamp(4rem,7.4vw,7rem)]!">Which one sounds like you?</h1>
        <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-ink-soft">Find the sentence closest to your own. The course beside it is the place to start.</p>
        <p className="mt-2 font-semibold text-sky-deep">{batch}</p>
      </header>

      <div className="wrap grid gap-16 nav:gap-24">
        {courses.map((course) => {
          const action = buyAction(course)
          return (
            <article key={course.id} className="match grid gap-9 nav:grid-cols-[1fr_1.35fr] nav:items-start nav:gap-10">
              <p className="need">“{course.need}”</p>
              <div className={`reply ${COVER[course.cover]}`}>
                <h2 className="max-w-[18ch] text-3xl font-extrabold leading-tight tracking-tight nav:text-5xl">
                  <Link to={`/courses/${course.id}`} className="hover:underline">{course.name}</Link>
                </h2>
                <p className="mt-4 max-w-[50ch] text-lg leading-relaxed">{course.summary}</p>
                <dl className="mt-7 flex flex-wrap gap-x-10 gap-y-4">
                  {feeFacts(course).map(([label, value]) => (
                    <div key={label}><dt>{label}</dt><dd className="text-xl font-bold">{value}</dd></div>
                  ))}
                </dl>
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a href={action.href} target="_blank" rel="noreferrer" className={`btn ${COVER_BUTTON[course.cover]}`}>
                    {action.label}<span className="sr-only">: {course.name}</span>
                  </a>
                  <Link to={`/courses/${course.id}`} className="btn underline underline-offset-4">
                    See details<span className="sr-only">: {course.name}</span>
                  </Link>
                </div>
              </div>
            </article>
          )
        })}
      </div>

      <div className="wrap mt-20 nav:mt-32">
        <div className="flex flex-wrap items-center justify-between gap-6 border-t-2 border-ink pt-8">
          <p className="max-w-[34ch] text-2xl font-bold leading-snug">Not sure which one fits? Tell us how you speak today.</p>
          <a href={whatsappLink('Hello, please help me choose the right course.')} target="_blank" rel="noreferrer" className="btn btn-line">Help me choose</a>
        </div>
      </div>
    </div>
  )
}
