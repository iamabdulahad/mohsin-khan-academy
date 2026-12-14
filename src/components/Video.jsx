import { useState } from 'react'

// Shows a local picture first. The YouTube player only loads after a click, which keeps the page fast.
export default function Video({ id, title, length, showTitle = true }) {
  const [playing, setPlaying] = useState(false)

  // No local picture yet: use the one YouTube has
  const usePictureFromYouTube = ({ currentTarget }) => {
    const src = `https://i.ytimg.com/vi/${id}/hqdefault.jpg`
    if (currentTarget.src !== src) currentTarget.src = src
  }

  return (
    <figure>
      <div className="relative aspect-video overflow-hidden rounded-xl bg-ink">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
            title={title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            className="absolute inset-0 size-full"
          />
        ) : (
          <button type="button" onClick={() => setPlaying(true)} aria-label={`Play video: ${title}`} className="group absolute inset-0 cursor-pointer">
            <img src={`/videos/${id}.webp`} onError={usePictureFromYouTube} alt="" width="1280" height="720" loading="lazy" className="size-full object-cover" />
            <span className="absolute bottom-3 left-3 flex min-h-11 items-center gap-2 rounded-lg bg-sun px-4 font-bold text-ink transition-colors group-hover:bg-paper">
              <svg viewBox="0 0 12 14" width="12" height="14" aria-hidden="true"><path d="M0 0 12 7 0 14z" fill="currentColor" /></svg>
              {length ? `Play, ${length}` : 'Play'}
            </span>
          </button>
        )}
      </div>
      {showTitle && <figcaption className="mt-3 text-lg font-semibold leading-snug">{title}</figcaption>}
    </figure>
  )
}
