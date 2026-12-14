import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap, useGSAP } from '../lib/gsap.js'
import Seo from '../components/Seo.jsx'
import { site } from '../config/site.js'
import { videos } from '../config/videos.js'
import StoryLine from '../components/StoryLine.jsx'
import Video from '../components/Video.jsx'

export default function About() {
  const root = useRef(null)

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // The sign on the academy door turns from a dream to open
      gsap.fromTo('.sign-board', { rotateX: -180 }, {
        rotateX: 0,
        ease: 'power1.inOut',
        scrollTrigger: { trigger: '.sign', start: 'top 78%', end: 'top 34%', scrub: 0.5 },
      })
    })
  }, { scope: root })

  return (
    <div ref={root}>
      <Seo title={`About Mohsin Khan | ${site.name}`} description={`The story of Mohsin Khan, who has trained ${site.trained} and opened his own academy in Bhopal in 2026.`} path="/about/" />

      <header className="relative overflow-hidden bg-sky nav:grid nav:min-h-[36rem] nav:items-center">
        <div className="wrap pb-10 pt-12 nav:py-24">
          <div className="nav:max-w-[56%]">
            <h1 className="section-title max-w-[13ch] nav:text-[clamp(3.5rem,6.4vw,6.25rem)]!">The house kept changing. The dream did not.</h1>
            <p className="mt-6 max-w-[46ch] text-xl leading-relaxed">
              Mohsin Khan is a speaker, educator and mentor who teaches in Bhopal and online. This is how he got from no direction to a classroom of his own.
            </p>
          </div>
        </div>
        {/* Always against the right edge, because the photo is cut straight on that side */}
        <img {...site.photo} alt="Mohsin Khan" className="ml-auto block h-auto w-[min(76vw,22rem)] nav:absolute nav:bottom-0 nav:right-0 nav:w-[min(38vw,33rem)]" />
      </header>

      <section className="overflow-x-clip bg-paper py-24 nav:py-36">
        <div className="wrap">
          <h2 className="sr-only">His story</h2>
          <StoryLine />
        </div>
      </section>

      <section className="bg-mist py-24 nav:py-32">
        <div className="wrap grid gap-10 nav:grid-cols-[1fr_1.5fr] nav:items-center nav:gap-16">
          <div>
            <h2 className="section-title max-w-[11ch]">Hear it from him.</h2>
            <p className="mt-5 max-w-[40ch] text-lg leading-relaxed text-ink-soft">He tells the story of the homes, the hard years and what kept him going.</p>
          </div>
          <Video {...videos.homes} />
        </div>
      </section>

      <section className="bg-sun py-24 nav:py-32">
        <div className="wrap grid gap-14 nav:grid-cols-2 nav:items-center nav:gap-16">
          <div>
            <div className="sign" aria-hidden="true">
              <div className="sign-board">
                <p className="sign-face bg-ink text-paper">Open</p>
                <p className="sign-face sign-back bg-paper text-ink">One day</p>
              </div>
            </div>
            <h2 className="mt-10 max-w-[16ch] text-4xl font-extrabold leading-[1.05] tracking-tight nav:text-6xl">“More than just a place to teach.”</h2>
            <p className="mt-5 max-w-[46ch] text-lg leading-relaxed">That is how he described the academy on its opening. He wants people to learn, grow in confidence and stay connected to their values.</p>
          </div>
          <Video {...videos.opening} />
        </div>
      </section>

      <section className="bg-paper py-20 nav:py-28">
        <div className="wrap flex flex-wrap items-center justify-between gap-8">
          <h2 className="max-w-[18ch] text-4xl font-extrabold leading-none tracking-tight nav:text-6xl">Come and learn with him.</h2>
          <div className="flex flex-wrap gap-3">
            <Link to="/courses" className="btn btn-sun">See courses</Link>
            <Link to="/contact" className="btn btn-line">Visit or contact us</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
