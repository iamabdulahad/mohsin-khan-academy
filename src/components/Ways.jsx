import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ways } from '../config/ways.js'

// Four upright cards. All their clips play together, without sound, while the cards are on screen.
export default function Ways() {
  const list = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.1 })
    observer.observe(list.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    list.current.querySelectorAll('video').forEach((video) => {
      if (inView && !still) video.play().catch(() => {})
      else video.pause()
    })
  }, [inView])

  return (
    <section className="bg-ink py-20 text-paper nav:py-28">
      <div className="wrap">
        <div className="grid gap-5 nav:grid-cols-[1.6fr_1fr] nav:items-center nav:gap-16">
          <h2 className="text-4xl font-extrabold leading-[1.05] tracking-tight nav:text-6xl">Ways to learn, meet and work together</h2>
          <p className="max-w-[44ch] text-lg leading-relaxed text-paper/85">Join the program, book a private meeting, or invite Mohsin sir to your event or podcast.</p>
        </div>
        <ul ref={list} className="ways mt-10 nav:mt-12" data-moving={inView}>
          {ways.map(({ id, title: [first, middle, last], to, href, picture, clip }) => {
            const card = (
              <>
                {clip
                  ? <video src={clip} poster={picture} muted loop playsInline preload="none" aria-hidden="true" />
                  : <img src={picture} alt="" loading="lazy" />}
                <span className="way-title"><b>{first}</b> <span>{middle}</span> <b>{last}</b></span>
              </>
            )
            return (
              <li key={id}>
                {to
                  ? <Link to={to} className="way">{card}</Link>
                  : <a href={href} target="_blank" rel="noreferrer" className="way">{card}</a>}
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
