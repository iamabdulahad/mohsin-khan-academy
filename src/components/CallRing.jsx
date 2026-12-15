import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap.js'

// A ring that fills like a call timer as it scrolls into view
export default function CallRing({ children, className = '', ...rest }) {
  const ring = useRef(null)

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(ring.current, { '--p': 0 }, {
        '--p': 1,
        ease: 'none',
        scrollTrigger: { trigger: ring.current, start: 'top 90%', end: 'top 50%', scrub: 0.4 },
      })
    })
  })

  return <span ref={ring} className={`call-ring ${className}`} {...rest}><span>{children}</span></span>
}
