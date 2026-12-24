import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap, useGSAP } from '../lib/gsap.js'
import Seo from '../components/Seo.jsx'
import { site } from '../config/site.js'
import { videos } from '../config/videos.js'
import StoryLine from '../components/StoryLine.jsx'
import Ripple from '../components/Ripple.jsx'
import Video from '../components/Video.jsx'
import { areas } from '../config/areas.js'
import { program } from '../config/program.js'

const FACTS = [
  ['Work', 'Speaker, educator and mentor'],
  ['Based in', 'Bhopal, teaching online and in person'],
  ['Academy', 'Opened in October 2026, near Moti Masjid'],
  ['Program', program.name],
]

const NUMBERS = [
  [site.livesChanged, 'lives changed'],
  ['15 to 16', 'rented homes before his own academy'],
  ['2 months', 'of live classes in his program'],
]

// What he gives his time to: the three areas, then how he works
const WORK = [
  ...areas,
  { id: 'career', name: 'Career direction', text: 'Helping people choose a skill and a path when they feel stuck.' },
  { id: 'belief', name: 'What he believes', text: 'Change your surroundings, start learning and stay consistent. The rest follows.' },
  { id: 'community', name: 'Sharing in public', text: 'Regular videos on life, faith, family and work, free for anyone on YouTube and Instagram.' },
]

export default function About() {
  const root = useRef(null)

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // The sign on the academy door turns from a dream to open
      gsap.fromTo('.sign-board', { rotateX: -180 }, {
        rotateX: 0,
        ease: 'power1.inOut',
        scrollTrigger: { trigger: '.sign', start: 'top 78%', end: 'top 34%', scrub: 0.5 },
      })
    })
  }, { scope: root })

  return (
    <div ref={root}>
      <Seo title={`About | ${site.name}`} description={`The story of Mohsin Bin Javed, who has changed ${site.livesChanged} lives and opened his own academy in Bhopal in 2026.`} path="/about/" />

      <header className="relative overflow-hidden bg-sky nav:grid nav:min-h-[min(38rem,calc(100svh-4.5rem))] nav:items-end">
        <div className="wrap relative z-10 pb-8 pt-10 nav:pb-16">
          <p className="font-semibold">About {site.name}</p>
          <h1 className="section-title mt-4 max-w-[13ch] nav:max-w-[11ch]">A life spent changing lives.</h1>
        </div>
        {/* He stays against the right edge, because the photo is cut straight on that side */}
        <div className="relative ml-auto w-[min(72vw,20rem)] nav:absolute nav:bottom-0 nav:right-0 nav:w-[min(38vw,33rem)]">
          <Ripple />
          <img {...site.photo} fetchPriority="high" className="relative block h-auto w-full" />
        </div>
      </header>

      <section className="bg-paper py-20 nav:py-32">
        <div className="wrap">
          <h2 className="font-semibold text-sky-deep">The purpose</h2>
          <p className="section-title mt-4 max-w-[20ch]">To help people live a better life than the one they were stuck in.</p>
          <div className="mt-12 grid gap-10 nav:mt-16 nav:grid-cols-[1.2fr_1fr] nav:gap-20">
            <div className="grid content-start gap-4 text-lg leading-relaxed text-ink-soft nav:text-xl nav:leading-relaxed">
              <p>Mohsin Bin Javed is a speaker, educator and mentor from Bhopal who teaches online and in person. He helps people communicate with confidence, manage their personal lives with Islamic values and start something of their own.</p>
              <p>He teaches from experience. He has spoken openly about a time with no direction, money troubles and people who let him down, and about the consistency that brought him out of it.</p>
            </div>
            <dl>
              {FACTS.map(([label, value]) => <div key={label} className="ruled"><dt className="text-ink-soft">{label}</dt><dd className="text-lg font-bold">{value}</dd></div>)}
            </dl>
          </div>
        </div>
      </section>

      <section aria-label="In numbers" className="bg-sky py-16 nav:py-20">
        <dl className="wrap grid gap-10 nav:grid-cols-3">
          {NUMBERS.map(([value, label]) => (
            <div key={label} className="flex flex-col-reverse justify-end"><dt className="mt-2 text-lg font-semibold">{label}</dt><dd className="text-6xl font-extrabold leading-none tracking-tight min-[72rem]:text-7xl">{value}</dd></div>
          ))}
        </dl>
      </section>

      <section className="overflow-x-clip bg-paper py-24 nav:py-36">
        <div className="wrap">
          <h2 className="mb-16 font-semibold text-sky-deep nav:mb-24">His story</h2>
          <StoryLine />
        </div>
      </section>

      <section className="bg-ink py-20 text-paper nav:py-32">
        <div className="wrap">
          <h2 className="section-title max-w-[14ch]">Where he gives his time</h2>
          <ul className="mt-12 grid gap-x-12 gap-y-10 sm:grid-cols-2 nav:mt-16 nav:grid-cols-3 nav:gap-y-14">
            {WORK.map(({ id, name, text }) => (
              <li key={id}>
                <h3 className="text-2xl font-extrabold tracking-tight nav:text-3xl">{name}</h3>
                <p className="mt-3 max-w-[38ch] text-lg leading-relaxed text-paper/85">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-mist py-24 nav:py-32">
        <div className="wrap grid gap-10 nav:grid-cols-[1fr_1.5fr] nav:items-center nav:gap-16">
          <div>
            <h2 className="section-title max-w-[11ch]">Hear it from him.</h2>
            <p className="mt-5 max-w-[40ch] text-lg leading-relaxed text-ink-soft">He tells the story of the homes, the hard years and what kept him going.</p>
          </div>
          <Video {...videos.homes} />
        </div>
      </section>

      <section className="bg-sun py-24 nav:py-32">
        <div className="wrap grid gap-14 nav:grid-cols-2 nav:items-center nav:gap-16">
          <div>
            <div className="sign" aria-hidden="true">
              <div className="sign-board">
                <p className="sign-face bg-ink text-paper">Open</p>
                <p className="sign-face sign-back bg-paper text-ink">One day</p>
              </div>
            </div>
            <h2 className="mt-10 max-w-[16ch] text-4xl font-extrabold leading-[1.05] tracking-tight nav:text-6xl">“More than just a place to teach.”</h2>
            <p className="mt-5 max-w-[46ch] text-lg leading-relaxed">That is how he described the academy on its opening. He wants people to learn, grow in confidence and stay connected to their values.</p>
          </div>
          <Video {...videos.opening} />
        </div>
      </section>

      <section className="bg-paper py-20 nav:py-28">
        <div className="wrap flex flex-wrap items-center justify-between gap-8">
          <h2 className="max-w-[18ch] text-4xl font-extrabold leading-none tracking-tight nav:text-6xl">Start with him.</h2>
          <div className="flex flex-wrap gap-3">
            <Link to={program.path} className="btn btn-sun">Join program</Link>
            <Link to="/meet" className="btn btn-line">Book a consultation</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
