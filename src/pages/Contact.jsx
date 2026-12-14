import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap.js'
import { useBatchLine } from '../lib/useBatchLine.js'
import { site } from '../config/site.js'
import Seo from '../components/Seo.jsx'
import MessageWriter from '../components/MessageWriter.jsx'

const WAYS = [
  { label: 'Call', value: site.phone, href: site.phoneLink },
  { label: 'Email', value: site.email, href: `mailto:${site.email}` },
  { label: 'Visit', value: site.address.join(', '), href: site.mapLink, newTab: true, hint: 'Opens Google Maps' },
]

export default function Contact() {
  const root = useRef(null)
  const batch = useBatchLine()

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // Each line is ruled across the page as its row arrives
      gsap.utils.toArray('.way', root.current).forEach((way) => {
        gsap.fromTo(way.querySelector('.way-rule'), { scaleX: 0 }, {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: { trigger: way, start: 'top 96%', end: 'top 62%', scrub: 0.4 },
        })
      })
    })
  }, { scope: root })

  return (
    <div ref={root}>
      <Seo title={`Contact | ${site.name}`} description={`Contact ${site.name}, ${site.address.join(', ')}. Call or WhatsApp ${site.phone}.`} path="/contact/" />

      <section className="bg-paper pb-24 pt-12 nav:pb-32 nav:pt-20">
        <div className="wrap">
          <h1 className="section-title max-w-[13ch] nav:text-[clamp(4rem,7.4vw,7rem)]!">Your first message, already written.</h1>
          <p className="mt-6 max-w-[50ch] text-lg leading-relaxed text-ink-soft">Choose a few answers and send the message to us on WhatsApp.</p>
          <p className="mt-2 font-semibold text-sky-deep">{batch}</p>
          <div className="mt-12 nav:mt-16"><MessageWriter /></div>
        </div>
      </section>

      <section className="bg-mist py-24 nav:py-32">
        <div className="wrap">
          <h2 className="section-title max-w-[14ch]">Or talk to us directly.</h2>
          <ul className="mt-10 nav:mt-14">
            {WAYS.map(({ label, value, href, newTab, hint }) => (
              <li key={label} className="way relative">
                <span className="way-rule absolute inset-x-0 top-0 h-0.5 origin-left bg-ink" aria-hidden="true" />
                <a href={href} {...(newTab && { target: '_blank', rel: 'noreferrer' })} className="grid gap-1 py-7 hover:text-sky-deep nav:grid-cols-[10rem_1fr] nav:items-baseline nav:gap-8">
                  <span className="text-lg font-semibold">{label}</span>
                  <span>
                    <span className="block text-2xl font-extrabold leading-tight tracking-tight [overflow-wrap:anywhere] nav:text-4xl">{value}</span>
                    {hint && <span className="mt-2 block">{hint}</span>}
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            {site.social.map(({ label, href }) => <a key={label} href={href} target="_blank" rel="noreferrer" className="btn btn-line">{label}</a>)}
          </div>
        </div>
      </section>
    </div>
  )
}
