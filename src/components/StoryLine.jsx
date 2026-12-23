import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap.js'
import { waveY } from '../lib/voiceWave.js'
import { site } from '../config/site.js'

// Everything here comes from what Mohsin Bin Javed has said publicly in his own videos
const CHAPTERS = [
  { title: 'No direction', text: 'He has spoken about a time when he did not know where life was going, money was short and people let him down.' },
  { title: '15 to 16 rented homes', text: 'That is how many times he remembers moving. He says every home taught him something.' },
  { title: 'One thing he kept', text: 'He did not give up consistency. He changed his surroundings, started learning and kept going.' },
  { title: 'Teaching others', text: `He turned what he learned into teaching, and has now changed ${site.livesChanged} lives.` },
  { title: 'His own academy', text: 'In October 2026 he opened his own academy near Moti Masjid, Bhopal.' },
]

// The home page wave turned upright: broken at the top, smooth at the bottom. 0 = top, 1 = bottom.
const POINTS = 360
const across = (down) => 50 + 44 * waveY(1 - down, 0.5, 0)
const PATH = Array.from({ length: POINTS + 1 }, (_, i) => `${i ? 'L' : 'M'}${across(i / POINTS).toFixed(2)} ${((i / POINTS) * 1000).toFixed(1)}`).join(' ')

export default function StoryLine() {
  const root = useRef(null)

  useGSAP(() => {
    const story = root.current
    const line = story.querySelector('.story-path')
    const dot = story.querySelector('.story-dot')
    const chapters = gsap.utils.toArray('.chapter', story)
    const state = { down: 0 }
    const draw = () => {
      line.style.clipPath = `inset(0% -10% ${(1 - state.down) * 100}% -10%)`
      dot.style.left = `${across(state.down)}%`
      dot.style.top = `${state.down * 100}%`
      const reached = state.down * story.offsetHeight
      chapters.forEach((chapter) => { chapter.dataset.on = chapter.offsetTop <= reached + 8 })
    }

    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      state.down = 0
      draw()
      gsap.to(state, {
        down: 1,
        ease: 'none',
        onUpdate: draw,
        scrollTrigger: { trigger: story, start: 'top 62%', end: 'bottom 62%', scrub: 0.4 },
      })
      // Without animation the whole line shows, with the dot at the end
      return () => { state.down = 1; draw() }
    })
  }, { scope: root })

  return (
    <div ref={root} className="story">
      <div className="story-line" aria-hidden="true">
        <svg viewBox="0 0 100 1000" preserveAspectRatio="none" className="story-path">
          <path d={PATH} fill="none" stroke="#0A9BE0" strokeWidth="4" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
        </svg>
        <span className="story-dot" style={{ left: `${across(1)}%`, top: '100%' }} />
      </div>
      <ol className="story-chapters">
        {CHAPTERS.map(({ title, text }) => (
          <li key={title} className="chapter" data-on="true">
            <h3 className="text-4xl font-extrabold leading-none tracking-tight nav:text-7xl">{title}</h3>
            <p className="mt-4 max-w-[46ch] text-lg leading-relaxed text-ink-soft nav:text-xl">{text}</p>
          </li>
        ))}
      </ol>
    </div>
  )
}
