// A clip-path that starts as the bars of a voice recording and opens into the full picture.
// `progress` 0 = bars, 1 = fully open. `seed` gives each picture its own voice.
const BARS = 15
const ease = (n) => { const x = Math.min(1, Math.max(0, n)); return x * x * (3 - 2 * x) }
const noise = (n) => { const s = Math.sin(n * 91.7 + 4.3) * 43758.5453; return s - Math.floor(s) }

export function voiceClip(progress, seed = 0) {
  if (progress >= 1) return 'none'
  const top = []
  const bottom = []
  for (let i = 0; i < BARS; i += 1) {
    // The middle bars open first, like a voice getting louder
    const fromMiddle = Math.abs(i - (BARS - 1) / 2) / ((BARS - 1) / 2)
    const open = ease(progress * 1.5 - fromMiddle * 0.5)
    const quiet = (0.1 + 0.6 * noise(i + seed * BARS)) * (1 - fromMiddle * 0.55)
    const half = (quiet + (1 - quiet) * open) * 50
    const gap = (1 - open) * 0.22
    const left = (((i + gap) / BARS) * 100).toFixed(2)
    const right = (((i + 1 - gap) / BARS) * 100).toFixed(2)
    const up = (50 - half).toFixed(2)
    const down = (50 + half).toFixed(2)
    top.push(`${left}% 50%`, `${left}% ${up}%`, `${right}% ${up}%`, `${right}% 50%`)
    bottom.unshift(`${right}% 50%`, `${right}% ${down}%`, `${left}% ${down}%`, `${left}% 50%`)
  }
  return `polygon(${[...top, ...bottom].join(',')})`
}
