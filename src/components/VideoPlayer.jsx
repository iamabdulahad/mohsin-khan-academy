import { useLayoutEffect, useRef, useState } from 'react'
import { gsap } from '../lib/gsap.js'
import { lockScroll } from '../lib/smooth.js'

const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// A YouTube video in a large player over the page. Shorts play upright, other videos wide.
// `from` is the picture that was clicked: the player grows out of it and shrinks back into it on Close.
export default function VideoPlayer({ video, from, onClose }) {
  const dialog = useRef(null)
  const frame = useRef(null)
  const shade = useRef(null)
  const top = useRef(null)
  const closing = useRef(false)
  const [ready, setReady] = useState(false) // the YouTube player loads once the opening move has finished
  const picture = from?.querySelector('img')?.currentSrc || `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`

  // How far and how much smaller the clicked picture is, compared with the big player
  const fromPicture = () => {
    const a = from.getBoundingClientRect()
    const b = frame.current.getBoundingClientRect()
    return { x: a.left - b.left, y: a.top - b.top, scaleX: a.width / b.width, scaleY: a.height / b.height }
  }
  const animated = () => from?.isConnected && !calm()

  useLayoutEffect(() => {
    const box = dialog.current
    box.showModal()
    lockScroll(true)
    if (animated()) {
      gsap.timeline({ onComplete: () => setReady(true) })
        .fromTo(shade.current, { opacity: 0 }, { opacity: 1, duration: 0.45, ease: 'power2.out' }, 0)
        .fromTo(frame.current, { ...fromPicture(), transformOrigin: '0 0' }, { x: 0, y: 0, scaleX: 1, scaleY: 1, duration: 0.6, ease: 'power3.inOut' }, 0)
        .fromTo(top.current, { y: -16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.35, ease: 'power2.out' }, 0.35)
    } else setReady(true)
    return () => { lockScroll(false); box.close() }
  }, [])

  const close = () => {
    if (closing.current) return
    closing.current = true
    setReady(false) // stop the video and show the picture again while it shrinks
    if (!animated()) { onClose(); return }
    gsap.timeline({ onComplete: onClose })
      .to(top.current, { opacity: 0, duration: 0.2 }, 0)
      .to(frame.current, { ...fromPicture(), duration: 0.5, ease: 'power3.inOut' }, 0.05)
      .to(shade.current, { opacity: 0, duration: 0.4, ease: 'power2.in' }, 0.1)
  }

  return (
    <dialog
      ref={dialog}
      aria-label={video.title}
      onCancel={(event) => { event.preventDefault(); close() }}
      className="player"
      data-lenis-prevent
    >
      <div ref={shade} className="player-shade" aria-hidden="true" />
      <div ref={top} className="relative flex items-start justify-between gap-4">
        <p className="max-w-[48ch] text-lg font-semibold leading-snug">{video.title}</p>
        <button type="button" onClick={close} className="btn flex-none cursor-pointer bg-sun text-ink hover:bg-paper">Close</button>
      </div>
      {/* Clicking the dark space around the video also closes it */}
      <div className="relative grid min-h-0 place-items-center" onClick={(event) => { if (event.target === event.currentTarget) close() }}>
        <div ref={frame} className={`player-frame ${video.short ? 'player-tall' : 'player-wide'}`}>
          <img src={picture} alt="" />
          {ready && (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0&playsinline=1`}
              title={video.title}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
            />
          )}
        </div>
      </div>
    </dialog>
  )
}
