import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap, useGSAP } from '../lib/gsap.js'
import { nav, site, whatsappLink } from '../config/site.js'

export default function Footer() {
  const root = useRef(null)

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo('.footer-wave', { clipPath: 'inset(0% 100% 0% 0%)' }, {
        clipPath: 'inset(0% 0% 0% 0%)',
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top 95%', end: 'clamp(top 35%)', scrub: 0.6 },
      })
    })
  }, { scope: root })

  return (
    <footer ref={root} className="bg-ink text-paper">
      <div className="wrap pt-16 nav:pt-24">
        <p className="max-w-[14ch] text-5xl font-extrabold leading-none tracking-tight nav:text-7xl">Start changing your life today.</p>
        <a href={whatsappLink()} target="_blank" rel="noreferrer" className="btn btn-sun mt-8 hover:bg-paper! hover:text-ink!">Message us on WhatsApp</a>
      </div>

      <svg viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true" className="footer-wave my-10 block h-20 w-full nav:h-28">
        <path
          d="M0 60 C80 0 160 0 240 60 S400 120 480 60 S640 0 720 60 S880 120 960 60 S1120 0 1200 60 S1360 120 1440 60"
          fill="none" stroke="#0A9BE0" strokeWidth="4" vectorEffect="non-scaling-stroke"
        />
      </svg>

      <div className="wrap grid gap-10 pb-12 sm:grid-cols-2 nav:grid-cols-[1.4fr_1fr_1fr]">
        <address className="grid justify-items-start gap-1 not-italic">
          <span className="mb-2 font-bold">{site.name}</span>
          <a href={site.mapLink} target="_blank" rel="noreferrer" className="py-1 hover:text-sun">
            {site.address.map((line) => <span key={line} className="block">{line}</span>)}
          </a>
          <a href={site.phoneLink} className="py-2 hover:text-sun">{site.phone}</a>
          <a href={`mailto:${site.email}`} className="break-all py-2 hover:text-sun">{site.email}</a>
        </address>
        <nav aria-label="Footer" className="grid content-start justify-items-start">
          {[...nav, { to: '/contact', label: 'Contact' }].map(({ to, label }) => <Link key={to} to={to} className="py-2 hover:text-sun">{label}</Link>)}
        </nav>
        <div className="grid content-start justify-items-start">
          {site.social.map(({ label, href }) => (
            <a key={label} href={href} target="_blank" rel="noreferrer" className="py-2 hover:text-sun">{label}</a>
          ))}
        </div>
      </div>
      <p className="wrap pb-8 text-sm text-paper/70">© {site.name}</p>
    </footer>
  )
}
