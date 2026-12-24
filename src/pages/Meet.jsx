import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { gsap, ScrollTrigger, useGSAP } from '../lib/gsap.js'
import { site, whatsappLink } from '../config/site.js'
import { videos } from '../config/videos.js'
import Seo from '../components/Seo.jsx'
import Video from '../components/Video.jsx'
import Portrait from '../components/Portrait.jsx'
import Globe from '../components/Globe.jsx'
import BeforeAfter from '../components/BeforeAfter.jsx'
import CallRing from '../components/CallRing.jsx'
import StudentReels from '../components/StudentReels.jsx'

// What people can talk about. `icon` is drawn in a 48 x 48 box.
const TOPICS = [
  { name: 'Personal life', text: 'Habits, discipline and a daily routine built on Islamic values.', icon: 'M24 41S7 31 7 18.5A9 9 0 0 1 24 14a9 9 0 0 1 17 4.5C41 31 24 41 24 41Z' },
  { name: 'Communication', text: 'Speaking with confidence at home, at work and in front of people.', icon: 'M7 9h34v23H23l-9 8v-8H7ZM15 18h18M15 24h11' },
  { name: 'Family and relationships', text: 'Handling conflict with patience, respect and good manners.', icon: 'M17 21a6 6 0 1 0 0-12 6 6 0 0 0 0 12ZM33 23a5 5 0 1 0 0-10 5 5 0 0 0 0 10ZM5 39c0-8 5-12 12-12s12 4 12 12M33 29c6 0 10 3 10 10' },
  { name: 'Career', text: 'Which direction to take, and which skill to learn next.', icon: 'M24 43a19 19 0 1 0 0-38 19 19 0 0 0 0 38ZM31 17l-4 10-10 4 4-10Z' },
  { name: 'Business and content', text: 'How to start online and what content to make first.', icon: 'M7 41h34M12 41V28M22 41V21M32 41V13M26 9h9v9' },
  { name: 'Important decisions', text: 'Thinking a big choice through with someone who listens.', icon: 'M24 43V25M24 25 10 11M24 25l14-14M10 20v-9h9M29 11h9v9' },
]

const BEFORE = ['Confused about a big decision', 'The same problem comes back every month', 'Lots of advice, but none that fits your life', 'No idea what to do first']
const AFTER = ['You see your options clearly', 'You understand what is causing the problem', 'You have advice for your own situation', 'You know your next simple step']

const INCLUDED = ['A private call, only you and Mohsin sir', 'Time to explain your own situation', 'Advice that fits your life, not general tips', 'Clear next steps to start with']

const STEPS = [
  { title: 'Pick a time', text: 'Choose a slot that suits you on the booking page.' },
  { title: 'Confirm it', text: 'Complete the booking there. The fee is shown before you confirm.' },
  { title: 'Meet him', text: 'Join the call and talk it through.' },
]

const { bookLink, price, length } = site.consultation

function Book({ className = 'btn-sun' }) {
  return <a href={bookLink} target="_blank" rel="noreferrer" className={`btn ${className}`}>Book a call</a>
}

export default function Meet() {
  const root = useRef(null)
  const [barOn, setBarOn] = useState(false)

  useGSAP(() => {
    // Phone booking bar: on after the top button leaves, off again at the end of the page
    ScrollTrigger.create({
      trigger: '.meet-book',
      start: 'bottom top+=72',
      endTrigger: root.current,
      end: 'bottom bottom',
      onToggle: ({ isActive }) => setBarOn(isActive),
    })

    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // Each topic's icon is drawn as if by hand
      gsap.fromTo('.topics path', { strokeDashoffset: 1 }, {
        strokeDashoffset: 0,
        ease: 'none',
        stagger: 0.25,
        scrollTrigger: { trigger: '.topics', start: 'top 80%', end: 'center 55%', scrub: 0.5 },
      })
    })
  }, { scope: root })

  return (
    <div ref={root} className="overflow-x-clip">
      <Seo
        title={`Meet Mohsin sir one to one | ${site.name}`}
        description="Book a one-to-one call with Mohsin Bin Javed about your personal life, family, communication, career or business."
        path="/meet/"
      />

      <header className="bg-ink text-paper">
        <div className="wrap grid justify-items-center pb-14 pt-8 text-center nav:pb-20 nav:pt-12">
          <h1 className="max-w-[17ch] text-balance text-4xl font-extrabold leading-[1.05] tracking-tight nav:text-6xl">Guidance for your life, <span className="text-sun">one to one.</span></h1>
          <p className="mt-5 max-w-[56ch] text-lg leading-relaxed text-paper/85">Talk privately with Mohsin sir about where you are, what is holding you back and what to do next.</p>
          <div className="meet-book mt-7 flex flex-wrap justify-center gap-3">
            <Book className="btn-sun hover:bg-paper! hover:text-ink!" />
            <a href={whatsappLink('Hello, I have a question about the one-to-one consultation.')} target="_blank" rel="noreferrer" className="btn underline underline-offset-4">Ask a question first</a>
          </div>
          {videos.meet && <div className="mt-9 w-full max-w-[68rem]"><Video {...videos.meet} showTitle={false} /></div>}
        </div>
      </header>

      <section className="bg-paper py-20 nav:py-32">
        <div className="wrap grid gap-10 nav:grid-cols-[1fr_1.3fr] nav:items-center nav:gap-20">
          <Portrait className="bg-sun pt-10" />
          <div>
            <h2 className="section-title max-w-[14ch]">Why meet one to one?</h2>
            <p className="mt-6 max-w-[54ch] text-lg leading-relaxed text-ink-soft">A video or a class speaks to everyone. Some problems need a real conversation, where somebody hears your whole situation before giving advice.</p>
            <div className="mt-10 grid gap-8 sm:grid-cols-2">
              <div className="border-t-4 border-sky pt-4"><h3 className="text-xl font-extrabold">Every life is different</h3><p className="mt-2 leading-relaxed text-ink-soft">What worked for someone else may not work for you.</p></div>
              <div className="border-t-4 border-sky pt-4"><h3 className="text-xl font-extrabold">Real problems need time</h3><p className="mt-2 leading-relaxed text-ink-soft">Some questions can’t be answered in a comment or a message.</p></div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-mist pt-20 nav:pt-28">
        <div className="wrap grid justify-items-center text-center">
          <h2 className="section-title max-w-[16ch]">From Bhopal to wherever you are</h2>
          <p className="mt-5 max-w-[50ch] text-lg leading-relaxed text-ink-soft">The meeting is a call, so you can book it from any city or country.</p>
          <Book className="btn-sun mt-7" />
        </div>
        <div className="mt-8 flex justify-center overflow-hidden"><Globe /></div>
      </section>

      <section className="bg-ink py-20 text-paper nav:py-28">
        <div className="wrap">
          <h2 className="section-title mx-auto max-w-[16ch] text-center">What you can talk about</h2>
          <ul className="topics mt-10 nav:mt-14">
            {TOPICS.map(({ name, text, icon }) => (
              <li key={name}>
                <svg viewBox="0 0 48 48" aria-hidden="true"><path d={icon} pathLength="1" strokeDasharray="1" /></svg>
                <h3 className="text-xl font-extrabold tracking-tight nav:text-2xl">{name}</h3>
                <p className="mx-auto mt-2 max-w-[32ch] leading-relaxed text-ink-soft">{text}</p>
              </li>
            ))}
          </ul>
          <div className="mt-10 text-center"><Book className="btn-sun hover:bg-paper! hover:text-ink!" /></div>
        </div>
      </section>

      <BeforeAfter title="Before and after the meeting" before={BEFORE} after={AFTER} />

      <section className="bg-sun py-20 nav:py-28">
        <div className="wrap grid gap-8 nav:grid-cols-[1.3fr_1fr] nav:items-end nav:gap-16">
          <div>
            <p className="text-lg font-semibold">Meet your guide</p>
            <h2 className="mt-2 text-6xl font-extrabold leading-[0.95] tracking-tight nav:text-8xl">{site.name}</h2>
          </div>
          <div>
            <p className="text-lg leading-relaxed">Speaker, educator and mentor from Bhopal. He has changed <b>{site.livesChanged} lives</b>, and he started from no direction himself.</p>
            <Link to="/about" className="btn mt-6 bg-ink text-paper hover:bg-paper hover:text-ink">Read his story</Link>
          </div>
        </div>
      </section>

      <section id="book" className="bg-mist py-20 nav:py-32">
        <div className="wrap">
          <h2 className="section-title mx-auto max-w-[16ch] text-center">Book your meeting</h2>
          <div className="mt-10 grid gap-10 nav:mt-14 nav:grid-cols-[1.1fr_1fr] nav:items-center nav:gap-16">
            <article className="rounded-3xl bg-ink p-7 text-paper nav:p-12">
              <h3 className="text-3xl font-extrabold tracking-tight nav:text-4xl">One-to-one meeting</h3>
              <dl className="mt-5 flex flex-wrap gap-x-10 gap-y-3">
                <div><dt className="text-paper/75">Fee</dt><dd className="text-xl font-bold text-sun">{price ?? 'Shown when you book'}</dd></div>
                <div><dt className="text-paper/75">Length</dt><dd className="text-xl font-bold text-sun">{length ?? 'Shown when you book'}</dd></div>
              </dl>
              <ul className="mt-6 grid gap-4 text-lg">
                {INCLUDED.map((line) => <li key={line} className="flex gap-3"><span className="compare-mark bg-sun text-ink" aria-hidden="true">✓</span>{line}</li>)}
              </ul>
              <Book className="btn-sun mt-9 w-full hover:bg-paper! hover:text-ink!" />
            </article>
            <ol className="grid gap-9">
              {STEPS.map(({ title, text }, i) => (
                <li key={title} className="flex items-center gap-6">
                  <CallRing className="size-20 shrink-0 nav:size-24">{i + 1}</CallRing>
                  <div><h3 className="text-2xl font-extrabold tracking-tight">{title}</h3><p className="mt-1 max-w-[34ch] text-lg leading-relaxed text-ink-soft">{text}</p></div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <StudentReels />

      <div className="buy-bar" data-on={barOn}>
        <span className="leading-tight"><b className="block text-lg">{price ?? 'One-to-one call'}</b>With {site.name}</span>
        <Book />
      </div>
    </div>
  )
}
