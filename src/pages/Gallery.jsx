import { useRef, useState } from 'react'
import { gsap, useGSAP } from '../lib/gsap.js'
import { albums } from '../config/gallery.js'
import { COVER } from '../lib/covers.js'
import Seo from '../components/Seo.jsx'
import { site } from '../config/site.js'
import PhotoViewer from '../components/PhotoViewer.jsx'

const COLOURS = ['sky', 'sun', 'ink']
const photos = albums.flatMap((album) => album.photos)

// Search engines skip this page until every empty frame is filled or deleted
const hasPlaceholders = photos.some((photo) => !photo.src)

export default function Gallery() {
  const root = useRef(null)
  const [shown, setShown] = useState(null)

  useGSAP(() => {
    const mm = gsap.matchMedia()

    // Wide screens: each album arrives as a pile of prints, then spreads out into place
    mm.add('(min-width: 56.25rem) and (prefers-reduced-motion: no-preference)', () => {
      gsap.utils.toArray('.album', root.current).forEach((album) => {
        // offsetLeft/offsetTop ignore the animation, so the distances stay right after a resize
        const toPileX = (i, el) => album.offsetWidth / 2 - (el.offsetLeft + el.offsetWidth / 2)
        const toPileY = (i, el) => album.offsetHeight * 0.4 - (el.offsetTop + el.offsetHeight / 2)
        gsap.from(album.children, {
          x: toPileX,
          y: toPileY,
          rotation: (i) => [-9, 7, -4, 11, -13][i % 5],
          scale: 0.72,
          ease: 'power1.inOut',
          stagger: { each: 0.06, from: 'end' },
          scrollTrigger: { trigger: album, start: 'top 80%', end: 'top 18%', scrub: 0.5, invalidateOnRefresh: true },
        })
      })
    })

    // Phones: each print straightens as it arrives
    mm.add('(max-width: 56.24rem) and (prefers-reduced-motion: no-preference)', () => {
      gsap.utils.toArray('.album > li', root.current).forEach((print, i) => {
        gsap.from(print.firstElementChild, {
          rotation: i % 2 ? 7 : -7,
          scale: 0.85,
          ease: 'none',
          scrollTrigger: { trigger: print, start: 'top 96%', end: 'top 60%', scrub: 0.4 },
        })
      })
    })
  }, { scope: root })

  return (
    <div ref={root} className="overflow-x-clip pb-24 nav:pb-36">
      <Seo title={`Gallery | ${site.name}`} description="Photos from classes, students and events at Mohsin Khan Academy, Bhopal." path="/gallery/" hidden={hasPlaceholders} />

      <header className="wrap pb-14 pt-12 nav:pb-20 nav:pt-20">
        <h1 className="section-title max-w-[11ch] nav:text-[clamp(4rem,7.4vw,7rem)]!">See the room before you join.</h1>
        <p className="mt-6 max-w-[48ch] text-lg leading-relaxed text-ink-soft">Classes, students and events at the academy in Bhopal. Open any photo to see it full size.</p>
      </header>

      <div className="wrap grid gap-20 nav:gap-32">
        {albums.map((album) => (
          <section key={album.title}>
            <h2 className="text-3xl font-extrabold tracking-tight nav:text-5xl">{album.title}</h2>
            <ul className="album mt-8 nav:mt-10">
              {album.photos.map((photo) => {
                const index = photos.indexOf(photo)
                return (
                  <li key={photo.text} className={`print-${photo.shape}`}>
                    <button type="button" onClick={() => setShown(index)} aria-label={`Open photo: ${photo.text}`} className="print">
                      {photo.src
                        ? <img src={photo.src} alt="" loading="lazy" />
                        : (
                          <span className={`grid size-full content-end p-4 text-left nav:p-5 ${COVER[COLOURS[index % COLOURS.length]]}`}>
                            <b>Placeholder</b>
                            {photo.text}
                          </span>
                        )}
                    </button>
                  </li>
                )
              })}
            </ul>
          </section>
        ))}
      </div>

      {shown !== null && <PhotoViewer photos={photos} index={shown} onChange={setShown} onClose={() => setShown(null)} />}
    </div>
  )
}
