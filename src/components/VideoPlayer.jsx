import { useLayoutEffect, useRef } from 'react'
import { lockScroll } from '../lib/smooth.js'

// A YouTube video in a dialog over the page. Shorts play upright, other videos wide.
export default function VideoPlayer({ video, onClose }) {
  const dialog = useRef(null)

  useLayoutEffect(() => {
    const box = dialog.current
    box.showModal()
    lockScroll(true)
    return () => { lockScroll(false); box.close() }
  }, [])

  return (
    <dialog ref={dialog} aria-label={video.title} onClose={() => { if (!dialog.current?.open) onClose() }} className="player" data-lenis-prevent>
      <div className="flex items-start justify-between gap-4">
        <p className="max-w-[48ch] text-lg font-semibold leading-snug">{video.title}</p>
        <button type="button" onClick={onClose} className="btn flex-none cursor-pointer bg-sun text-ink hover:bg-paper">Close</button>
      </div>
      {/* Clicking the dark space around the video also closes it */}
      <div className="grid min-h-0 place-items-center" onClick={(event) => { if (event.target === event.currentTarget) onClose() }}>
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0&playsinline=1`}
          title={video.title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          className={video.short ? 'player-tall' : 'player-wide'}
        />
      </div>
    </dialog>
  )
}
