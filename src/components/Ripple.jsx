import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap.js'

// Rings of dots, each dot a person. The centre is behind his head.
const RINGS = [54, 62, 70, 78, 86, 94].map((radius, ring) => {
  const count = Math.round(radius * 0.55)
  return {
    radius,
    size: 1.5 - ring * 0.13,
    dots: Array.from({ length: count }, (_, i) => {
      const angle = ((i + (ring % 2) / 2) / count) * Math.PI * 2
      return [(100 + Math.cos(angle) * radius).toFixed(2), (100 + Math.sin(angle) * radius).toFixed(2)]
    }),
  }
})

// One changed life reaching others: a sun comes up behind him and rings of people spread out from it
export default function Ripple() {
  const root = useRef(null)

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.timeline()
        .fromTo('.ripple-sun', { scale: 0, svgOrigin: '100 100' }, { scale: 1, duration: 1.1, ease: 'back.out(1.3)' })
        .fromTo('.ripple-ring', { scale: 0.45, autoAlpha: 0, svgOrigin: '100 100' }, { scale: 1, autoAlpha: 1, duration: 1.3, stagger: 0.12, ease: 'power3.out' }, 0.25)
      // Then a soft wave keeps travelling outwards, only while the photo can be seen
      gsap.fromTo('.ripple-dots', { opacity: 0.45 }, {
        opacity: 1,
        duration: 0.9,
        ease: 'sine.inOut',
        stagger: { each: 0.28, repeat: -1, yoyo: true, repeatDelay: 0.5 },
        scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', toggleActions: 'play pause resume pause' },
      })
    })
  }, { scope: root })

  return (
    <svg ref={root} viewBox="0 0 200 200" className="ripple" aria-hidden="true">
      {RINGS.map(({ radius, size, dots }) => (
        <g key={radius} className="ripple-ring">
          <g className="ripple-dots">{dots.map(([x, y]) => <circle key={`${x} ${y}`} cx={x} cy={y} r={size.toFixed(2)} fill="#fff" />)}</g>
        </g>
      ))}
      <circle className="ripple-sun" cx="100" cy="100" r="46" fill="#ffc933" />
    </svg>
  )
}
