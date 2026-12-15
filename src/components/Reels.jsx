import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { lockScroll } from '../lib/smooth.js'
import { gsap, useGSAP } from '../lib/gsap.js'
import { COVER } from '../lib/covers.js'
import { findCourse } from '../config/courses.js'

const COLOURS = ['sky', 'sun', 'ink']
const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Instagram reels play inside Instagram's own player, in a dialog over the page
function InstagramPlayer({ code, onClose }) {
  const dialog = useRef(null)
  useLayoutEffect(() => {
    const box = dialog.current
    box.showModal()
    lockScroll(true)
    return () => { lockScroll(false); box.close() }
  }, [])

  return (
    <dialog ref={dialog} aria-label="Student review" onClose={() => { if (!dialog.current?.open) onClose() }} className="reel-player" data-lenis-prevent>
      <div className="flex w-full items-center justify-between gap-4">
        <a href={`https://www.instagram.com/reel/${code}/`} target="_blank" rel="noreferrer" className="font-semibold underline underline-offset-4">Open on Instagram</a>
        <button type="button" onClick={onClose} className="btn cursor-pointer bg-sun text-ink hover:bg-paper">Close</button>
      </div>
      <iframe
        src={`https://www.instagram.com/reel/${code}/embed/`}
        title="Student review on Instagram"
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        className="reel-frame"
      />
    </dialog>
  )
}

function Reel({ reel, index, active, near, playing, muted, onSelect, onMute, onBlocked, onEnd }) {
  const { src, instagram, poster, name, course } = reel
  const real = Boolean(src || instagram)
  const video = useRef(null)
  const bar = useRef(null)

  useEffect(() => {
    const el = video.current
    if (!el) return
    if (playing) {
      // Browsers can refuse to start a video with sound; then it starts silent
      el.play().catch((error) => { if (error.name === 'NotAllowedError') onBlocked() })
    } else el.pause()
  }, [playing, muted, near])

  // A reel starts from the beginning each time you come back to it
  useEffect(() => { if (!active && video.current) video.current.currentTime = 0 }, [active])

  const showProgress = ({ currentTarget: el }) => {
    bar.current.style.transform = `scaleX(${el.duration ? el.currentTime / el.duration : 0})`
  }

  const who = name ?? (real ? 'Student review' : 'Student name')
  const action = !active ? `Show ${who}` : src ? `${playing ? 'Pause' : 'Play'} ${who}` : `Watch ${who}`

  return (
    <div className={`reel-card ${real ? 'bg-ink text-paper' : COVER[COLOURS[index % COLOURS.length]]}`}>
      {!src && instagram && poster && near && <img src={poster} alt="" loading="lazy" className="absolute inset-0 size-full object-cover" />}
      {src && near && (
        <video
          ref={video}
          src={src}
          poster={poster ?? undefined}
          muted={muted}
          playsInline
          preload={active ? 'auto' : poster ? 'none' : 'metadata'}
          onTimeUpdate={showProgress}
          onEnded={onEnd}
          className="absolute inset-0 size-full object-cover"
        />
      )}

      <button type="button" onClick={onSelect} aria-label={action} className="reel-tap">
        {(src ? !playing : instagram) && active && (
          <svg viewBox="0 0 12 14" width="44" height="52" aria-hidden="true"><path d="M0 0 12 7 0 14z" fill="#FFC933" /></svg>
        )}
      </button>

      <span className="reel-progress" aria-hidden="true"><span ref={bar} /></span>

      <div className={`reel-text ${real ? 'reel-shade' : ''}`}>
        {!real && <p>Placeholder</p>}
        <p className="text-lg font-bold leading-tight">{who}</p>
        <p>{findCourse(course)?.name ?? 'Course name'}</p>
      </div>

      {src && active && (
        <button type="button" onClick={onMute} className="reel-sound">{muted ? 'Turn sound on' : 'Turn sound off'}</button>
      )}
    </div>
  )
}

// Student videos side by side. Swipe, scroll sideways or use the buttons; the middle one plays.
export default function Reels({ reels }) {
  const root = useRef(null)
  const strip = useRef(null)
  const [active, setActive] = useState(0)
  const [near, setNear] = useState(false) // close enough to start loading videos
  const [visible, setVisible] = useState(false)
  const [paused, setPaused] = useState(false)
  const [muted, setMuted] = useState(true)
  const [instagram, setInstagram] = useState(null) // the reel open in the player

  const show = (index, smooth = true) => {
    const card = strip.current.children[index]
    if (!card) return
    strip.current.scrollTo({
      left: card.offsetLeft - (strip.current.clientWidth - card.offsetWidth) / 2,
      behavior: smooth && !calm() ? 'smooth' : 'auto',
    })
  }

  useEffect(() => {
    // People who prefer less motion start each video themselves
    if (calm()) setPaused(true)

    const loading = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) setNear(true) }, { rootMargin: '600px 0px' })
    const watching = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.5 })
    // The active reel is the one crossing the middle line of the strip
    const middle = new IntersectionObserver((entries) => {
      const entry = entries.find((item) => item.isIntersecting)
      if (entry) setActive([...strip.current.children].indexOf(entry.target))
    }, { root: strip.current, rootMargin: '0px -49.5% 0px -49.5%' })

    loading.observe(strip.current)
    watching.observe(strip.current)
    ;[...strip.current.children].forEach((card) => middle.observe(card))
    return () => { loading.disconnect(); watching.disconnect(); middle.disconnect() }
  }, [])

  useGSAP(() => {
    // On wide screens start on the third reel, so there are videos on both sides
    if (window.matchMedia('(min-width: 56.25rem)').matches) show(Math.min(2, Math.floor(reels.length / 2)), false)

    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // Each reel grows towards the middle of the strip and gets smaller as it leaves
      gsap.utils.toArray('.reel', root.current).forEach((reel) => {
        gsap.timeline({
          defaults: { ease: 'none', duration: 1 },
          scrollTrigger: { trigger: reel, scroller: strip.current, horizontal: true, start: 'left right', end: 'right left', scrub: true },
        })
          .fromTo(reel.firstElementChild, { scale: 0.78 }, { scale: 1 })
          .to(reel.firstElementChild, { scale: 0.78 })
      })
    })
  }, { scope: root })

  return (
    <section ref={root} aria-label="Student reels" className="overflow-x-clip bg-mist py-12 nav:py-16">
      <ul ref={strip} className="reels">
        {reels.map((reel, i) => (
          <li key={reel.src ?? i} className="reel">
            <Reel
              reel={reel}
              index={i}
              active={i === active}
              near={near}
              playing={i === active && visible && !paused}
              muted={muted}
              onSelect={() => {
                if (i !== active) { show(i); if (!calm()) setPaused(false) }
                else if (!reel.src && reel.instagram) setInstagram(reel.instagram)
                else setPaused(!paused)
              }}
              onMute={() => setMuted(!muted)}
              onBlocked={() => (muted ? setPaused(true) : setMuted(true))}
              onEnd={() => (i < reels.length - 1 && !calm() ? show(i + 1) : setPaused(true))}
            />
          </li>
        ))}
      </ul>
      <div className="wrap mt-6 flex items-center justify-center gap-4">
        <button type="button" onClick={() => show(active - 1)} disabled={active === 0} className="btn btn-line cursor-pointer disabled:pointer-events-none disabled:opacity-35">Previous</button>
        <p className="min-w-16 text-center font-semibold">{active + 1} of {reels.length}</p>
        <button type="button" onClick={() => show(active + 1)} disabled={active === reels.length - 1} className="btn btn-line cursor-pointer disabled:pointer-events-none disabled:opacity-35">Next</button>
      </div>
      {instagram && <InstagramPlayer code={instagram} onClose={() => setInstagram(null)} />}
    </section>
  )
}
