import { useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { gsap, ScrollTrigger, useGSAP } from '../lib/gsap.js'
import { buyAction, courses, feeFacts, findCourse } from '../config/courses.js'
import { COVER, COVER_BUTTON } from '../lib/covers.js'
import Seo, { Facts } from '../components/Seo.jsx'
import { site, whatsappLink } from '../config/site.js'
import ClassRegister from '../components/ClassRegister.jsx'
import Video from '../components/Video.jsx'
import NotFound from './NotFound.jsx'

export default function CoursePage() {
  const course = findCourse(useParams().id)
  return course ? <Course course={course} /> : <NotFound />
}

function Course({ course }) {
  const { name, mode, summary, work, video, terms, price, buyLink, buyNote, cover, dailyClasses } = course
  const action = buyAction(course)
  const root = useRef(null)
  const [barOn, setBarOn] = useState(false)

  useGSAP(() => {
    // Phone buy bar: on after the top button leaves, off again at the end of the page
    ScrollTrigger.create({
      trigger: '.course-buy',
      start: 'bottom top+=72',
      endTrigger: root.current,
      end: 'bottom bottom',
      onToggle: ({ isActive }) => setBarOn(isActive),
    })

    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // A marker pen runs over each skill as it arrives
      gsap.utils.toArray('.marker', root.current).forEach((marker) => {
        gsap.from(marker, { backgroundSize: '0% 100%', ease: 'none', scrollTrigger: { trigger: marker, start: 'top 82%', end: 'top 52%', scrub: 0.4 } })
      })
    })
  }, { scope: root })

  return (
    <div ref={root}>
      <Seo title={`${name} | ${site.name}`} description={summary} path={`/courses/${course.id}/`} />
      <Facts data={{
        '@type': 'Course',
        name,
        description: summary,
        provider: { '@type': 'EducationalOrganization', name: site.name },
        ...(price && { offers: { '@type': 'Offer', category: 'Paid', price: price.replace(/[^0-9]/g, ''), priceCurrency: 'INR', url: buyLink } }),
      }} />

      <header className={COVER[cover]}>
        <div className="wrap pb-12 pt-5 nav:pb-14 nav:pt-6">
          <Link to="/courses" className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4">All courses</Link>
          <h1 className="section-title mt-4 max-w-[20ch] nav:text-[clamp(2.75rem,min(4.6vw,8svh),4.5rem)]!">{name}</h1>
          <div className="mt-6 grid gap-8 nav:grid-cols-[1.2fr_1fr] nav:items-end nav:gap-16">
            <div>
              <p className="max-w-[46ch] text-xl leading-relaxed">{summary}</p>
              <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-4">
                {feeFacts(course).map(([label, value]) => (
                  <div key={label}><dt>{label}</dt><dd className="text-xl font-bold">{value}</dd></div>
                ))}
              </dl>
            </div>
            <div className="course-buy">
              <div className="flex flex-wrap gap-3">
                <a href={action.href} target="_blank" rel="noreferrer" className={`btn ${COVER_BUTTON[cover]}`}>
                  {buyLink ? `Buy for ${price}` : action.label}
                </a>
                {buyLink && (
                  <a href={whatsappLink(`Hello, I have a question about: ${name}.`)} target="_blank" rel="noreferrer" className="btn underline underline-offset-4">Ask a question first</a>
                )}
              </div>
              <p className="mt-4 max-w-[44ch]">{buyNote ?? 'Message us for the fee and the next start date.'}</p>
            </div>
          </div>
        </div>
      </header>

      <section className="bg-paper py-24 nav:py-32">
        <div className="wrap grid gap-12 nav:grid-cols-[1fr_1.5fr] nav:gap-16">
          <h2 className="section-title max-w-[9ch]">What you work on</h2>
          <ul className="grid gap-10">
            {work.map(([title, text]) => (
              <li key={title}>
                <h3 className="text-2xl font-bold leading-snug nav:text-4xl nav:tracking-tight"><span className="marker">{title}</span></h3>
                <p className="mt-3 max-w-[52ch] text-lg leading-relaxed text-ink-soft">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {dailyClasses && <ClassRegister />}

      <section className="bg-mist py-24 nav:py-32">
        <div className={`wrap grid gap-12 ${terms.length ? 'nav:grid-cols-[1.5fr_1fr] nav:gap-16' : ''}`}>
          <div className="max-w-[62rem]"><Video {...video} /></div>
          {terms.length > 0 && (
            <div>
              <h2 className="text-3xl font-extrabold tracking-tight">Before you pay</h2>
              <ul className="mt-4">{terms.map((term) => <li key={term} className="notebook-line">{term}</li>)}</ul>
            </div>
          )}
        </div>
      </section>

      {courses.length > 1 && <section className="bg-paper py-20 nav:py-28">
        <div className="wrap">
          <h2 className="text-3xl font-extrabold tracking-tight nav:text-4xl">Other courses</h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {courses.filter((other) => other !== course).map((other) => (
              <Link key={other.id} to={`/courses/${other.id}`} className={`group grid min-h-44 content-between gap-6 rounded-2xl p-6 nav:p-8 ${COVER[other.cover]}`}>
                <span className="max-w-[18ch] text-2xl font-extrabold leading-tight tracking-tight group-hover:underline">{other.name}</span>
                <span className="font-semibold">{other.mode}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>}

      <div className="buy-bar" data-on={barOn}>
        <span className="leading-tight"><b className="block text-lg">{price ?? 'Ask for the fee'}</b>{mode}</span>
        <a href={action.href} target="_blank" rel="noreferrer" className="btn btn-sun">{buyLink ? 'Buy now' : action.label}</a>
      </div>
    </div>
  )
}
