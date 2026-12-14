// Draws the hero's voice wave. `progress` 0 = shaky and broken, 1 = smooth and confident.
// The change sweeps from left to right, so both voices are visible at once.

const TAU = Math.PI * 2
export const clamp01 = (n) => Math.min(1, Math.max(0, n))
const smoothstep = (n) => { const x = clamp01(n); return x * x * (3 - 2 * x) }
const mix = (a, b, n) => a + (b - a) * n

// How settled the voice is at position u (0 = left, 1 = right)
export const settledAt = (u, progress) => smoothstep((progress * 1.35 - u) / 0.35)

const hash = (i) => { const s = Math.sin(i * 127.1 + 11.7) * 43758.5453; return (s - Math.floor(s)) * 2 - 1 }

// Straight, uneven spikes with silent gaps, like someone stopping mid-sentence
function shaky(u, t) {
  const x = u * 92
  const i = Math.floor(x)
  const spike = mix(hash(i), hash(i + 1), x - i)
  const speaking = smoothstep((Math.sin(u * 23 + 0.6) + Math.sin(u * 9.5 + 2)) * 0.8 + 0.15)
  return spike * speaking * (0.82 + 0.18 * Math.sin(t * 1.6 + i * 0.9))
}

function smooth(u, t, line) {
  const swell = 0.45 + 0.55 * Math.sin(Math.PI * u)
  return swell * (
    0.66 * Math.sin(u * TAU * 2.1 - t * 0.9 + line * 0.2) +
    0.34 * Math.sin(u * TAU * 3.4 - t * 0.55 + line * 0.34)
  )
}

export function waveY(u, progress, t, line = 0) {
  return mix(shaky(u, t) * 0.8, smooth(u, t, line), settledAt(u, progress))
}

export function drawWave(ctx, { width, height, progress, time, lines }) {
  ctx.clearRect(0, 0, width, height)
  const mid = height / 2
  const reach = height * 0.42
  const step = width > 900 ? 3 : 2

  for (let line = lines - 1; line >= 0; line -= 1) {
    const main = line === 0
    const strength = main ? 1 : 0.62 * (1 - line / lines)

    // Extra lines only exist where the voice has settled
    const paint = ctx.createLinearGradient(0, 0, width, 0)
    for (let s = 0; s <= 10; s += 1) {
      const k = settledAt(s / 10, progress)
      const r = Math.round(mix(11, 10, k)); const g = Math.round(mix(34, 155, k)); const b = Math.round(mix(57, 224, k))
      paint.addColorStop(s / 10, `rgba(${r},${g},${b},${main ? 1 : strength * k})`)
    }

    ctx.beginPath()
    for (let x = 0; x <= width + step; x += step) {
      const y = mid + waveY(x / width, progress, time, line) * reach
      if (x === 0) ctx.moveTo(x, y)
      else ctx.lineTo(x, y)
    }
    ctx.strokeStyle = paint
    ctx.lineWidth = main ? mix(1.6, 4.5, smoothstep(progress)) : 1.5
    ctx.lineJoin = 'round'
    ctx.stroke()
  }

  // Yellow marker rides the point where the voice is changing
  const u = mix(0.03, 0.97, progress)
  const y = mid + waveY(u, progress, time) * reach
  ctx.beginPath()
  ctx.arc(u * width, y, 10, 0, TAU)
  ctx.fillStyle = '#FFC933'
  ctx.fill()
  ctx.lineWidth = 3
  ctx.strokeStyle = '#0B2239'
  ctx.stroke()
}
