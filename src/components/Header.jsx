import { useEffect, useRef, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import Brand from './Brand.jsx'
import { lockScroll } from '../lib/smooth.js'
import { ScrollTrigger } from '../lib/gsap.js'
import { nav, site, whatsappLink } from '../config/site.js'

function VoiceLink({ to, label }) {
  return (
    <NavLink to={to} className="voice-link">
      {label}
      <svg viewBox="0 0 100 8" preserveAspectRatio="none" aria-hidden="true">
        <path vectorEffect="non-scaling-stroke" d="M0 4 L6 1 L11 7 L17 2 L23 6 C32 0 40 0 50 4 S68 8 77 4 S92 1 100 4" />
      </svg>
    </NavLink>
  )
}

export default function Header() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const header = useRef(null)
  const toggle = useRef(null)
  const [hidden, setHidden] = useState(false)

  useEffect(() => { setOpen(false); setHidden(false) }, [pathname])

  // The bar slides away while you scroll down and comes back as soon as you scroll up.
  // It stays near the top of the page, and while a section is pinned under it (the Home hero).
  useEffect(() => {
    let last = window.scrollY
    let waiting = false
    const update = () => {
      waiting = false
      const y = window.scrollY
      if (y < 120 || ScrollTrigger.getAll().some((st) => st.pin && st.isActive)) { setHidden(false); last = y; return }
      if (Math.abs(y - last) < 8) return
      setHidden(y > last)
      last = y
    }
    const onScroll = () => { if (!waiting) { waiting = true; requestAnimationFrame(update) } }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Other bars that stick under the header (the Videos topics) move up with it
  const away = hidden && !open
  useEffect(() => { document.documentElement.style.setProperty('--head', away ? '0rem' : '4.5rem') }, [away])

  useEffect(() => {
    if (!open) return undefined
    const onKey = (event) => {
      if (event.key === 'Escape') { setOpen(false); toggle.current?.focus(); return }
      if (event.key !== 'Tab') return
      // Keep the keyboard inside the open menu
      const items = [...header.current.querySelectorAll('a, button')].filter((el) => el.offsetParent !== null)
      const first = items[0]
      const last = items[items.length - 1]
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus() }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus() }
    }
    const wide = window.matchMedia('(min-width: 56.25rem)')
    const onWide = () => { if (wide.matches) setOpen(false) }
    lockScroll(true)
    window.addEventListener('keydown', onKey)
    wide.addEventListener('change', onWide)
    return () => {
      lockScroll(false)
      window.removeEventListener('keydown', onKey)
      wide.removeEventListener('change', onWide)
    }
  }, [open])

  return (
    <header ref={header} data-away={away} onFocus={() => setHidden(false)} className="site-header sticky top-0 z-40 bg-paper">
      <div className="wrap flex h-18 items-center justify-between gap-6">
        <Brand onClick={() => setOpen(false)} />

        <nav aria-label="Main" className="hidden items-center gap-6 nav:flex min-[72rem]:gap-8">
          {nav.map((item) => <VoiceLink key={item.to} {...item} />)}
          <a href={whatsappLink()} target="_blank" rel="noreferrer" className="btn btn-sun ml-2 min-h-11! py-2! max-[71.99rem]:hidden">WhatsApp us</a>
        </nav>

        <button
          ref={toggle}
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(!open)}
          className="min-h-11 px-2 font-semibold nav:hidden"
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Main" data-lenis-prevent className="fixed inset-x-0 bottom-0 top-18 flex flex-col overflow-y-auto bg-ink px-5 pb-8 pt-6 text-paper nav:hidden">
          {nav.map(({ to, label }) => (
            <NavLink key={to} to={to} onClick={() => setOpen(false)} className="py-2.5 text-4xl font-bold tracking-tight aria-[current=page]:text-sun">
              {label}
            </NavLink>
          ))}
          <div className="mt-auto grid gap-3 pt-8">
            <a href={whatsappLink()} target="_blank" rel="noreferrer" className="btn btn-sun">WhatsApp us</a>
            <a href={site.phoneLink} className="btn">Call {site.phone}</a>
          </div>
        </nav>
      )}
    </header>
  )
}
