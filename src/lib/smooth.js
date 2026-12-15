import Lenis from 'lenis'
import { gsap, ScrollTrigger } from './gsap.js'

// Smooth scrolling for the whole site, driven by the same clock as the GSAP animations.
// People who ask their device for less motion keep the normal scroll.
export let lenis = null

export function startSmoothScroll() {
  if (lenis || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {}
  lenis = new Lenis({
    autoRaf: false,
    allowNestedScroll: true, // the reels strip and the phone menu keep their own scrolling
    prevent: (node) => node.nodeName === 'DIALOG',
  })
  lenis.on('scroll', ScrollTrigger.update)
  const tick = (time) => lenis.raf(time * 1000)
  gsap.ticker.add(tick)
  gsap.ticker.lagSmoothing(0)
  return () => {
    gsap.ticker.remove(tick)
    lenis.destroy()
    lenis = null
  }
}

// While the phone menu or the photo viewer is open, the page behind stays still
export const pauseScroll = () => lenis?.stop()
export const resumeScroll = () => lenis?.start()

export function scrollToTop() {
  if (lenis) lenis.scrollTo(0, { immediate: true, force: true })
  else window.scrollTo(0, 0)
}

// Used by the phone menu and the photo viewer: true holds the page still, false lets it scroll again
export function lockScroll(locked) {
  document.body.style.overflow = locked ? 'hidden' : ''
  if (locked) pauseScroll()
  else resumeScroll()
}
