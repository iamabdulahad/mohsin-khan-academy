import { useRef, useState } from 'react'
import { ScrollTrigger, useGSAP } from '../lib/gsap.js'
import { site, whatsappLink } from '../config/site.js'
import { areas } from '../config/areas.js'
import Seo from '../components/Seo.jsx'
import CallRing from '../components/CallRing.jsx'

const STEPS = [
  { title: 'Pick a time', text: 'Choose a slot that suits you on the booking page.' },
  { title: 'Confirm it', text: 'Complete the booking there. The price is shown before you confirm.' },
  { title: 'Talk it through', text: 'Speak one to one with Mohsin sir and leave with clear next steps.' },
]

export default function Consultation() {
  const { bookLink, price, length } = site.consultation
  const root = useRef(null)
  const [barOn, setBarOn] = useState(false)

  useGSAP(() => {
    // Phone booking bar: on after the top button leaves, off again at the end of the page
    ScrollTrigger.create({
      trigger: '.consult-book',
      start: 'bottom top+=72',
      endTrigger: root.current,
      end: 'bottom bottom',
      onToggle: ({ isActive }) => setBarOn(isActive),
    })
  }, { scope: root })

  const facts = [['Format', 'One-to-one call'], ['With', 'Mohsin Bin Javed'], ['Length', length ?? 'Shown when you book'], ['Fee', price ?? 'Shown when you book']]
  const book = { href: bookLink, target: '_blank', rel: 'noreferrer' }

  return (
    <div ref={root}>
      <Seo
        title={`One-to-one Consultation | ${site.name}`}
        description="Book a one-to-one call with Mohsin Bin Javed about your career, content creation, communication or personal life."
        path="/consultation/"
      />

      <header className="bg-ink text-paper">
        <div className="wrap pb-14 pt-12 nav:pb-20 nav:pt-20">
          <p className="font-semibold text-sun">One-to-one consultation</p>
          <h1 className="section-title mt-4 max-w-[14ch] nav:text-[clamp(3.5rem,6.6vw,6.5rem)]!">Talk it through with Mohsin sir.</h1>
          <div className="mt-8 grid gap-10 nav:grid-cols-[1.2fr_1fr] nav:items-end nav:gap-16">
            <div>
              <p className="max-w-[46ch] text-xl leading-relaxed text-paper/85">A private call for career guidance, content creation, communication or your personal life. You leave knowing what to do next.</p>
              <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-4">
                {facts.map(([label, value]) => (
                  <div key={label}><dt className="text-paper/75">{label}</dt><dd className="text-xl font-bold">{value}</dd></div>
                ))}
              </dl>
            </div>
            <div className="consult-book">
              <div className="flex flex-wrap gap-3">
                <a {...book} className="btn btn-sun hover:bg-paper!">Book a call</a>
                <a href={whatsappLink('Hello, I have a question about the one-to-one consultation.')} target="_blank" rel="noreferrer" className="btn underline underline-offset-4">Ask a question first</a>
              </div>
              <p className="mt-4 max-w-[44ch] text-paper/80">Booking opens on Mohsin sir’s booking page, where you choose a time.</p>
            </div>
          </div>
        </div>
      </header>

      <section className="bg-paper py-24 nav:py-32">
        <div className="wrap grid gap-12 nav:grid-cols-[1fr_1.5fr] nav:gap-16">
          <h2 className="section-title max-w-[10ch]">What you can bring.</h2>
          <ul className="grid gap-x-10 gap-y-12 sm:grid-cols-2">
            {areas.map(({ id, name, text }) => (
              <li key={id}>
                <h3 className="text-2xl font-bold leading-snug nav:text-3xl nav:tracking-tight"><span className="marker">{name}</span></h3>
                <p className="mt-3 max-w-[40ch] text-lg leading-relaxed text-ink-soft">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-mist py-24 nav:py-32">
        <div className="wrap">
          <h2 className="section-title max-w-[12ch]">How it works.</h2>
          <ol className="mt-12 grid gap-12 nav:mt-16 nav:grid-cols-3 nav:gap-10">
            {STEPS.map(({ title, text }, i) => (
              <li key={title} className="flex gap-6 nav:block">
                <CallRing className="size-20 shrink-0 nav:size-28">{i + 1}</CallRing>
                <div className="nav:mt-6">
                  <h3 className="text-2xl font-extrabold tracking-tight nav:text-3xl">{title}</h3>
                  <p className="mt-2 max-w-[34ch] text-lg leading-relaxed text-ink-soft">{text}</p>
                </div>
              </li>
            ))}
          </ol>
          <a {...book} className="btn btn-sun mt-14">Book a call</a>
        </div>
      </section>

      <div className="buy-bar" data-on={barOn}>
        <span className="leading-tight"><b className="block text-lg">{price ?? 'One-to-one call'}</b>With Mohsin Bin Javed</span>
        <a {...book} className="btn btn-sun">Book a call</a>
      </div>
    </div>
  )
}
