import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap.js'

const RAD = Math.PI / 180
const BHOPAL = [23.3, 77.4]
// Where the lines from Bhopal end. Only directions to show "online", not places where he has students.
const ENDS = [[52, 35], [45, 112], [4, 45], [2, 108], [30, 40]]

const point = (lat, lon) => [Math.cos(lat * RAD) * Math.sin(lon * RAD), Math.sin(lat * RAD), Math.cos(lat * RAD) * Math.cos(lon * RAD)]

// Evenly spread dots over the whole ball
const DOTS = Array.from({ length: 2200 }, (_, i) => {
  const y = 1 - (2 * (i + 0.5)) / 2200
  const r = Math.sqrt(1 - y * y)
  const a = i * Math.PI * (3 - Math.sqrt(5))
  return [Math.cos(a) * r, y, Math.sin(a) * r]
})

function turn([x, y, z], spin, tilt) {
  const x1 = x * Math.cos(spin) - z * Math.sin(spin)
  const z1 = x * Math.sin(spin) + z * Math.cos(spin)
  return [x1, y * Math.cos(tilt) - z1 * Math.sin(tilt), y * Math.sin(tilt) + z1 * Math.cos(tilt)]
}

// The point `k` of the way along the curve between two places, lifted above the ball
function along(a, b, k) {
  const angle = Math.acos(a[0] * b[0] + a[1] * b[1] + a[2] * b[2])
  const p = Math.sin((1 - k) * angle) / Math.sin(angle)
  const q = Math.sin(k * angle) / Math.sin(angle)
  const lift = 1 + Math.sin(k * Math.PI) * 0.14
  return [0, 1, 2].map((i) => (a[i] * p + b[i] * q) * lift)
}

// The top half of a dotted globe. It turns to Bhopal as you scroll, then lines go out from there.
export default function Globe() {
  const canvas = useRef(null)

  useGSAP(() => {
    const el = canvas.current
    const ctx = el.getContext('2d')
    const state = { turn: 1, lines: 1 }
    let size = 0

    const draw = () => {
      if (!size) return
      const r = size * 0.44
      const spin = BHOPAL[1] * RAD - (1 - state.turn) * 1.9
      const place = (p) => { const [x, y, z] = turn(p, spin, -0.32); return [size / 2 + x * r, size * 0.5 - y * r, z] }
      ctx.clearRect(0, 0, size, size)
      ctx.fillStyle = '#0b2239'
      ctx.beginPath(); ctx.arc(size / 2, size / 2, r, 0, Math.PI * 2); ctx.fill()
      ctx.fillStyle = '#7cc8ee'
      DOTS.forEach((dot) => {
        const [x, y, z] = place(dot)
        if (z <= 0.02 || y > size * 0.56) return
        ctx.globalAlpha = 0.15 + z * 0.6
        ctx.beginPath(); ctx.arc(x, y, size * 0.0022, 0, Math.PI * 2); ctx.fill()
      })
      ctx.globalAlpha = 1
      const home = point(...BHOPAL)
      ctx.strokeStyle = '#ffc933'; ctx.fillStyle = '#ffc933'; ctx.lineWidth = Math.max(1.5, size * 0.003)
      ENDS.forEach((end) => {
        const target = point(...end)
        if (state.lines <= 0) return
        ctx.beginPath()
        for (let i = 0; i <= 40; i += 1) { const [x, y] = place(along(home, target, (i / 40) * state.lines)); if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y) }
        ctx.stroke()
        const [x, y] = place(along(home, target, state.lines))
        ctx.beginPath(); ctx.arc(x, y, size * 0.007, 0, Math.PI * 2); ctx.fill()
      })
      const [x, y, z] = place(home)
      if (z > 0) {
        ctx.beginPath(); ctx.arc(x, y, size * 0.013, 0, Math.PI * 2); ctx.fill()
        ctx.fillStyle = '#ffffff'; ctx.font = `700 ${Math.max(15, size * 0.024)}px "Mona Sans Variable", sans-serif`; ctx.textAlign = 'center'
        ctx.fillText('Bhopal', x, y + Math.max(26, size * 0.046))
      }
    }
    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      size = el.clientWidth
      el.width = size * ratio
      el.height = size * ratio
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      draw()
    }
    const observer = new ResizeObserver(resize)
    observer.observe(el)
    resize()

    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      Object.assign(state, { turn: 0, lines: 0 })
      draw()
      gsap.timeline({ defaults: { ease: 'none' }, onUpdate: draw, scrollTrigger: { trigger: el, start: 'top 95%', end: 'top 30%', scrub: 0.5 } })
        .to(state, { turn: 1, duration: 1, ease: 'power1.out' })
        .to(state, { lines: 1, duration: 0.6 }, 0.7)
      return () => { Object.assign(state, { turn: 1, lines: 1 }); draw() }
    })
    return () => observer.disconnect()
  })

  return <div className="globe"><canvas ref={canvas} aria-hidden="true" /></div>
}
