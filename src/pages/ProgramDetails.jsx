import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { gsap, ScrollTrigger, useGSAP } from '../lib/gsap.js'
import { program } from '../config/program.js'
import { site, whatsappLink } from '../config/site.js'
import Seo, { Facts } from '../components/Seo.jsx'
import Video from '../components/Video.jsx'
import BeforeAfter from '../components/BeforeAfter.jsx'
import Portrait from '../components/Portrait.jsx'
import StudentReels from '../components/StudentReels.jsx'
import Questions from '../components/Questions.jsx'

const { name, kind, summary, price, payLink, payNote, facts, batches, trailer, reasons, before, after, terms } = program

function Access({ className = 'btn-sun' }) {
  return <a href={payLink} target="_blank" rel="noreferrer" className={`btn ${className}`}>Access this course</a>
}

export default function ProgramDetails() {
  const root = useRef(null)
  const [barOn, setBarOn] = useState(false)

  useGSAP(() => {
    // Phones: the button stays at the bottom after the top one scrolls away
    ScrollTrigger.create({
      trigger: '.program-access',
      start: 'bottom top+=72',
      endTrigger: root.current,
      end: 'bottom bottom',
      onToggle: ({ isActive }) => setBarOn(isActive),
    })

    const mm = gsap.matchMedia()
    mm.add({ wide: '(min-width: 56.25rem) and (prefers-reduced-motion: no-preference)', small: '(max-width: 56.24rem) and (prefers-reduced-motion: no-preference)' }, ({ conditions }) => {
      const { wide } = conditions
      // The road gets painted from one reason to the next
      const fills = gsap.utils.toArray('.road-fill', root.current)
      if (wide) {
        gsap.fromTo(fills, { scaleX: 0 }, { scaleX: 1, ease: 'none', stagger: 0.5, scrollTrigger: { trigger: '.road', start: 'top 80%', end: 'top 25%', scrub: 0.5 } })
      } else {
        fills.forEach((fill) => gsap.fromTo(fill, { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: fill, start: 'top 92%', end: 'top 50%', scrub: 0.4 } }))
      }
    })
  }, { scope: root })

  return (
    <div ref={root} className="overflow-x-clip">
      <Seo title={`${name} | ${site.name}`} description={summary} path={`${program.path}/`} />
      <Facts data={{
        '@type': 'Course',
        name,
        description: summary,
        provider: { '@type': 'EducationalOrganization', name: site.name },
        offers: { '@type': 'Offer', category: 'Paid', price: price.replace(/[^0-9]/g, ''), priceCurrency: 'INR', url: payLink },
      }} />

      <header className="bg-ink text-paper">
        <div className="wrap grid justify-items-center pb-14 pt-8 text-center nav:pb-20 nav:pt-12">
          <p className="font-semibold text-sun">{kind}: {name}</p>
          <h1 className="mt-4 max-w-[19ch] text-balance text-4xl font-extrabold leading-[1.05] tracking-tight nav:text-6xl">Your life needs a roadmap, not motivation all the time.</h1>
          <p className="mt-5 max-w-[56ch] text-lg leading-relaxed text-paper/85">{summary}</p>
          <div className="program-access mt-7 grid justify-items-center gap-3">
            <Access className="btn-sun hover:bg-paper! hover:text-ink!" />
            <p>{price} for 2 months</p>
          </div>
          <div className="mt-9 w-full max-w-[68rem]"><Video {...trailer} showTitle={false} /></div>
        </div>
      </header>

      <BeforeAfter title="Life before and after the program" before={before} after={after} note="This is what the program works towards. Your own results depend on your practice and consistency." />

      <section className="bg-ink py-20 text-paper nav:py-32">
        <div className="wrap">
          <h2 className="section-title max-w-[16ch]">Why you should join this program</h2>
          <dl className="mt-8 flex flex-wrap gap-x-12 gap-y-5">
            {facts.map(([label, value]) => <div key={label}><dt className="text-paper/75">{label}</dt><dd className="text-xl font-bold">{value}</dd></div>)}
          </dl>
          <ol className="road mt-14 nav:mt-20">
            {reasons.map(({ title, text }) => (
              <li key={title}>
                <span className="road-line" aria-hidden="true"><span className="road-fill" /></span>
                <div className="pt-6">
                  <h3 className="max-w-[16ch] text-3xl font-extrabold leading-tight tracking-tight min-[72rem]:text-4xl">{title}</h3>
                  <p className="mt-3 max-w-[40ch] text-lg leading-relaxed text-paper/85">{text}</p>
                </div>
              </li>
            ))}
          </ol>
          <Access className="btn-sun mt-14 hover:bg-paper! hover:text-ink!" />
        </div>
      </section>

      <section className="bg-mist py-20 nav:py-28">
        <div className="wrap">
          <h2 className="section-title max-w-[14ch]">Upcoming batches</h2>
          <ul className="mt-10 grid gap-5 nav:mt-14 nav:grid-cols-2">
            {batches.map(({ name: batch, starts, time, place }) => (
              <li key={batch} className="flex flex-col items-start rounded-3xl bg-paper p-7 nav:p-10">
                <h3 className="text-xl font-bold text-sky-deep">{batch}</h3>
                <p className="mt-3 text-3xl font-extrabold leading-tight tracking-tight nav:text-4xl">{starts}</p>
                {time && <p className="mt-2 text-2xl font-bold">{time}</p>}
                <p className="mt-3 text-lg text-ink-soft">{place}</p>
                <a href={whatsappLink(`Hello, I would like to join the ${batch.toLowerCase()} batch of the ${name}. Please send me the details.`)} target="_blank" rel="noreferrer" className="btn btn-line mt-7">Ask about this batch</a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-paper py-20 nav:py-32">
        <div className="wrap grid gap-10 nav:grid-cols-[1fr_1.2fr] nav:items-center nav:gap-20">
          <Portrait className="bg-sun pt-10" />
          <div>
            <h2 className="section-title max-w-[12ch]">Your mentor, {site.name}</h2>
            <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-ink-soft">He has changed {site.livesChanged} lives, and he started from no direction himself. He teaches the live classes and keeps you on your road for the full two months.</p>
            <Link to="/about" className="btn btn-line mt-8">Read his story</Link>
          </div>
        </div>
      </section>

      <StudentReels />

      <section className="bg-paper pt-20 nav:pt-32">
        <div className="wrap grid gap-8 nav:grid-cols-[1fr_1.4fr] nav:gap-16">
          <h2 className="section-title max-w-[10ch]">Before you pay</h2>
          <ul className="text-lg">{terms.map((term) => <li key={term} className="ruled">{term}</li>)}</ul>
        </div>
      </section>

      <Questions />

      <section className="bg-sun py-20 nav:py-28">
        <div className="wrap grid justify-items-center gap-7 text-center">
          <h2 className="section-title max-w-[16ch]">Start changing your life today.</h2>
          <div className="flex flex-wrap justify-center gap-3">
            <Access className="bg-ink text-paper hover:bg-paper hover:text-ink" />
            <a href={whatsappLink(`Hello, I have a question about the ${name}.`)} target="_blank" rel="noreferrer" className="btn btn-line">Ask a question first</a>
          </div>
          <p>{payNote}</p>
        </div>
      </section>

      <div className="buy-bar" data-on={barOn}>
        <span className="leading-tight"><b className="block text-lg">{price}</b>2 months, live</span>
        <Access />
      </div>
    </div>
  )
}
