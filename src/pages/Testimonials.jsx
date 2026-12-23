import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap.js'
import { isRealReel, quotes, reels, stories } from '../config/testimonials.js'
import { site, whatsappLink } from '../config/site.js'
import { videos } from '../config/videos.js'
import Seo from '../components/Seo.jsx'
import Reels from '../components/Reels.jsx'
import StoryDeck from '../components/StoryDeck.jsx'
import DemoTag from '../components/DemoTag.jsx'
import Video from '../components/Video.jsx'

// Search engines skip this page while it still has demo content
const hasDemo = [...stories, ...quotes].some((item) => item.demo)
const videoReels = reels.filter(isRealReel)

function Story({ story }) {
  const { name, work, before, now, photo, demo } = story
  return (
    <li className="then-now">
      <div className="flex items-center gap-4">
        {photo
          ? <img src={photo} alt="" width="64" height="64" loading="lazy" className="size-16 rounded-full object-cover" />
          : <span className="grid size-16 shrink-0 place-items-center rounded-full bg-mist text-xl font-extrabold" aria-hidden="true">{name[0]}</span>}
        <p><b className="block text-lg leading-tight">{name}</b><span className="text-ink-soft">{work}</span>{demo && <DemoTag />}</p>
      </div>
      <p><span className="block text-ink-soft">Before</span><span className="text-lg font-semibold">{before}</span></p>
      <span className="then-arrow max-nav:hidden" aria-hidden="true" />
      <p className="then-card rounded-xl bg-ink p-5 text-paper"><span className="block text-sun">Now</span><span className="text-lg font-bold">{now}</span></p>
    </li>
  )
}

export default function Testimonials() {
  const root = useRef(null)

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // Each arrow draws itself from "before" to "now", and the new life arrives at its end
      gsap.utils.toArray('.then-now', root.current).forEach((row) => {
        gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: row, start: 'top 88%', end: 'top 55%', scrub: 0.5 } })
          .fromTo(row.querySelector('.then-arrow'), { scaleX: 0 }, { scaleX: 1 })
          .fromTo(row.querySelector('.then-card'), { clipPath: 'inset(0% 100% 0% 0% round 0.75rem)' }, { clipPath: 'inset(0% 0% 0% 0% round 0.75rem)' }, 0.25)
      })
    })
  }, { scope: root })

  return (
    <div ref={root}>
      <Seo title={`Testimonials | ${site.name}`} description="People who learned with Mohsin Bin Javed talk about what changed in their lives, in their own videos and words." path="/testimonials/" hidden={hasDemo} />

      <header className="overflow-x-clip bg-mist pb-16 pt-8 nav:pb-24 nav:pt-12">
        <div className="wrap grid justify-items-center text-center">
          <h1 className="text-4xl font-extrabold leading-[1.05] tracking-tight nav:text-6xl">Their lives changed.<span className="block text-sky-deep">Hear it from them.</span></h1>
          <p className="mt-5 flex flex-wrap justify-center gap-x-5 rounded-full bg-paper px-6 py-2.5 nav:text-lg">
            <span><b>{site.livesChanged}</b> lives changed</span><span><b>2 months</b> live program</span>
          </p>
        </div>
        {stories.length > 0 && <StoryDeck stories={stories} />}
      </header>

      {videoReels.length > 0 && (
        <section className="bg-paper pt-20 nav:pt-28">
          <h2 className="section-title wrap mb-8 text-center">Watch their videos</h2>
          <Reels reels={videoReels} />
        </section>
      )}

      {stories.length > 0 && (
        <section className="bg-paper py-20 nav:py-32">
          <div className="wrap">
            <h2 className="section-title mx-auto max-w-[16ch] text-center">Where they started, where they are now</h2>
            <ul className="mt-10 grid gap-4 nav:mt-14">{stories.map((story) => <Story key={story.name} story={story} />)}</ul>
          </div>
        </section>
      )}

      {quotes.length > 0 && (
        <section className="bg-sky py-20 nav:py-32">
          <div className="wrap">
            <h2 className="section-title max-w-[12ch]">In their own words</h2>
            <ul className="mt-10 gap-5 sm:columns-2 nav:mt-14 nav:columns-3">
              {quotes.map(({ text, name, demo }) => (
                <li key={text} className="mb-5 break-inside-avoid rounded-2xl bg-paper p-6">
                  <p className="text-xl font-semibold leading-snug">“{text}”</p>
                  <p className="mt-4 text-ink-soft">{name}{demo && <DemoTag />}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section aria-label="His method" className="wrap grid gap-8 py-20 nav:grid-cols-[1.9fr_1fr] nav:items-end nav:gap-12 nav:py-32">
        <Video {...videos.method} showTitle={false} />
        <div>
          <h2 className="text-3xl font-extrabold leading-tight tracking-tight nav:text-5xl">{videos.method.title}</h2>
          <p className="mt-4 text-lg text-ink-soft">Mohsin sir explains how he works with his students.</p>
        </div>
      </section>

      <div className="wrap pb-20 nav:pb-32">
        <div className="flex flex-wrap items-center justify-between gap-6 border-t-2 border-ink pt-8">
          <div>
            <h2 className="max-w-[26ch] text-2xl font-bold leading-snug">Has your life changed too? Send us your video.</h2>
            <p className="mt-2 max-w-[48ch] text-ink-soft">We only show it here after you agree.</p>
          </div>
          <a href={whatsappLink('Hello, I am a student and I want to send a video about what changed for me.')} target="_blank" rel="noreferrer" className="btn btn-sun">Send on WhatsApp</a>
        </div>
      </div>
    </div>
  )
}
