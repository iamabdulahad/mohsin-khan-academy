import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap, useGSAP } from '../lib/gsap.js'
import { buyAction, courses } from '../config/courses.js'
import { COVER } from '../lib/covers.js'

function Notebook({ course }) {
  const { id, name, mode, summary, points, price, buyNote, cover } = course
  const action = buyAction(course)

  return (
    <article className="notebook">
      <div className="notebook-cover">
        <div className={`notebook-inside ${COVER[cover]}`}>
          <h3 className="max-w-[14ch] text-3xl font-extrabold leading-tight tracking-tight nav:text-4xl">{name}</h3>
          <p className="mt-6 text-lg font-semibold">{mode}</p>
        </div>
        {/* The closed front of the notebook; it turns away as the cover opens */}
        <div className={`notebook-front ${COVER[cover]}`} aria-hidden="true">
          <span className="max-w-[12ch] text-4xl font-extrabold leading-none tracking-tight">{name}</span>
        </div>
      </div>

      <div className="notebook-page">
        <p className="text-xl font-semibold leading-snug">{summary}</p>
        <ul className="mt-5">
          {points.map((point) => <li key={point} className="notebook-line">{point}</li>)}
        </ul>
        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
          <a href={action.href} target="_blank" rel="noreferrer" className="btn btn-sun">
            {action.label}<span className="sr-only">: {name}</span>
          </a>
          {price
            ? <span className="text-3xl font-extrabold tracking-tight">{price}</span>
            : <span className="font-semibold">Fee shared on WhatsApp</span>}
        </div>
        <Link to={`/courses/${id}`} className="mt-3 inline-flex min-h-11 items-center font-semibold text-sky-deep underline underline-offset-4 hover:text-ink">
          See the full course<span className="sr-only">: {name}</span>
        </Link>
        {buyNote && <p className="mt-2 text-ink-soft">{buyNote}</p>}
      </div>
    </article>
  )
}

export default function CourseNotebooks() {
  const root = useRef(null)

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add('(min-width: 56.25rem) and (prefers-reduced-motion: no-preference)', () => {
      gsap.utils.toArray('.notebook', root.current).forEach((book) => {
        const cover = book.querySelector('.notebook-cover')
        gsap.fromTo(cover, { rotateY: 180 }, {
          rotateY: 0,
          ease: 'none',
          // Once the notebook is open its button must be clickable, so the cover never sits over the page for long
          scrollTrigger: { trigger: book, start: 'top 82%', end: 'top 34%', scrub: 0.5 },
        })
      })
    })
  }, { scope: root })

  return (
    <section ref={root} className="overflow-x-clip bg-mist py-24 nav:py-36">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="font-semibold text-sky-deep">The English and communication course</p>
            <h2 className="section-title mt-3 max-w-[14ch]">Open the course and look inside.</h2>
          </div>
          <Link to="/courses" className="btn btn-line">Course and guidance</Link>
        </div>
        <div className="mt-12 grid gap-10 nav:mt-16 nav:gap-20">
          {courses.map((course) => <Notebook key={course.id} course={course} />)}
        </div>
      </div>
    </section>
  )
}
