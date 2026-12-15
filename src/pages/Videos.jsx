import { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { gsap, ScrollTrigger, useGSAP } from '../lib/gsap.js'
import { topics } from '../config/library.js'
import { site } from '../config/site.js'
import Seo from '../components/Seo.jsx'
import VideoPlayer from '../components/VideoPlayer.jsx'
import NotFound from './NotFound.jsx'

const youtube = site.social.find(({ label }) => label === 'YouTube').href
// His own Instagram, where the same videos are posted as reels
const instagram = 'https://www.instagram.com/mohsinbinjaved/'

const pad = (n) => String(n).padStart(2, '0')

function Play() {
  return <svg viewBox="0 0 12 14" width="12" height="14" aria-hidden="true"><path d="M0 0 12 7 0 14z" fill="currentColor" /></svg>
}

// A normal video: wide picture, length and title
function Wide({ video, onPlay }) {
  return (
    <li className="vcard">
      <button type="button" onClick={(event) => onPlay({ video, from: event.currentTarget.querySelector('.vthumb') })} className="group block w-full cursor-pointer text-left">
        <span className="vthumb aspect-video">
          <img src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`} alt="" width="480" height="360" loading="lazy" />
          <span className="vplay"><Play />{video.length}</span>
        </span>
        <span className="mt-3 block text-lg font-semibold leading-snug group-hover:underline">{video.title}</span>
      </button>
    </li>
  )
}

// A Short: upright picture with the title on it
function Tall({ video, onPlay }) {
  return (
    <li className="vcard vshort">
      <button type="button" onClick={(event) => onPlay({ video, from: event.currentTarget })} className="vthumb aspect-[9/16] w-full cursor-pointer text-left">
        <img src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`} alt="" width="480" height="360" loading="lazy" />
        <span className="vshort-text"><Play /><span>{video.title}</span></span>
      </button>
    </li>
  )
}

export default function Videos() {
  const root = useRef(null)
  const [playing, setPlaying] = useState(null)
  // Each topic has its own address, e.g. /videos/life. /videos on its own opens the first topic.
  const { topic: id = topics[0].id } = useParams()
  const index = topics.findIndex((item) => item.id === id)
  const topic = topics[index]

  // Phones: slide the row of topics so the open one is in view
  useEffect(() => {
    const chip = root.current?.querySelector('.chip[aria-current]')
    if (chip) chip.closest('ul').scrollLeft = chip.parentElement.offsetLeft - 20
  }, [id])

  useGSAP(() => {
    if (!topic) return
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // The topic heading slides in, its bar fills, then the videos rise into place a row at a time
      gsap.timeline({ defaults: { ease: 'power3.out' } })
        .fromTo('.topic-head > *', { y: 36, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.6, stagger: 0.08 })
        .fromTo('.shelf-bar', { scaleX: 0 }, { scaleX: 1, duration: 0.8, ease: 'power2.inOut' }, '<0.15')
      ScrollTrigger.batch(gsap.utils.toArray('.vcard', root.current), {
        start: 'top 95%',
        once: true,
        onEnter: (batch) => gsap.fromTo(batch, { y: 48, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.7, ease: 'power3.out', stagger: 0.06, overwrite: true }),
      })
    })
  }, { scope: root, dependencies: [id] })

  if (!topic) return <NotFound />

  const wide = topic.videos.filter((video) => !video.short)
  const tall = topic.videos.filter((video) => video.short)

  return (
    <div ref={root} className="overflow-x-clip pb-24 nav:pb-36">
      <Seo
        title={`${topic.name} videos | ${site.name}`}
        description={`Free videos from Mohsin Bin Javed: ${topic.name.toLowerCase()}. ${topic.text}`}
        path={`/videos/${topic.id}/`}
      />

      {/* Each topic opens its own page. React Router changes the page without reloading. */}
      <nav aria-label="Video topics" className="chips">
        <ul className="wrap flex gap-2">
          {topics.map((item) => (
            <li key={item.id} className="flex-none">
              <Link to={`/videos/${item.id}`} aria-current={item.id === topic.id ? 'page' : undefined} className="chip">
                {item.name} <span className="opacity-70">{item.videos.length}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <section aria-labelledby="topic-title" className="wrap pt-10 nav:pt-14">
        <div className="topic-head grid gap-4 nav:grid-cols-[auto_1fr] nav:items-end nav:gap-10">
          <p aria-hidden="true" className="text-[clamp(3.5rem,8vw,7rem)] font-extrabold leading-[0.8] tracking-tight text-sky">{pad(index + 1)}</p>
          <div>
            <h1 id="topic-title" className="text-4xl font-extrabold leading-tight tracking-tight nav:text-6xl">{topic.name}</h1>
            <p className="mt-2 max-w-[56ch] text-lg text-ink-soft">{topic.text} <span className="font-semibold text-ink">{topic.videos.length} videos.</span></p>
          </div>
        </div>
        <span aria-hidden="true" className="shelf-line"><span className="shelf-bar" /></span>

        {wide.length > 0 && (
          <ul className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 nav:grid-cols-3">
            {wide.map((video) => <Wide key={video.id} video={video} onPlay={setPlaying} />)}
          </ul>
        )}

        {tall.length > 0 && (
          <div className="mt-14">
            <h2 className="text-2xl font-bold">Short videos <span className="font-semibold text-ink-soft">{tall.length}</span></h2>
            <ul className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 nav:grid-cols-5">
              {tall.map((video) => <Tall key={video.id} video={video} onPlay={setPlaying} />)}
            </ul>
          </div>
        )}

        {/* The next topic, so people can keep going without scrolling back up */}
        {index < topics.length - 1 && (
          <Link to={`/videos/${topics[index + 1].id}`} className="group mt-20 flex items-center justify-between gap-6 rounded-2xl bg-mist p-8 nav:mt-28 nav:p-12">
            <span>
              <span className="block font-semibold text-sky-deep">Next topic</span>
              <span className="mt-1 block text-3xl font-extrabold tracking-tight group-hover:underline nav:text-4xl">{topics[index + 1].name}</span>
            </span>
            <span aria-hidden="true" className="text-4xl font-bold transition-transform group-hover:translate-x-2">→</span>
          </Link>
        )}
      </section>

      <div className="wrap mt-10 flex flex-wrap items-center justify-between gap-6 border-t-2 border-mist pt-10">
        <p className="max-w-[30ch] text-xl font-bold leading-snug">New videos come out every week.</p>
        <div className="flex flex-wrap gap-3">
          <a href={youtube} target="_blank" rel="noreferrer" className="btn btn-sun">Subscribe on YouTube</a>
          <a href={instagram} target="_blank" rel="noreferrer" className="btn btn-line">Follow on Instagram</a>
        </div>
      </div>

      {playing && <VideoPlayer video={playing.video} from={playing.from} onClose={() => setPlaying(null)} />}
    </div>
  )
}
