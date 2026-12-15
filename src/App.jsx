import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { ScrollTrigger } from './lib/gsap.js'
import { scrollToTop, startSmoothScroll } from './lib/smooth.js'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import Courses from './pages/Courses.jsx'
import CoursePage from './pages/CoursePage.jsx'
import Reviews from './pages/Reviews.jsx'
import Videos from './pages/Videos.jsx'
import About from './pages/About.jsx'
import Contact from './pages/Contact.jsx'
import Consultation from './pages/Consultation.jsx'
import NotFound from './pages/NotFound.jsx'

export default function App() {
  const { pathname } = useLocation()

  // New page: start at the top, then re-measure, because the footer stays but its position changes
  useEffect(() => {
    scrollToTop()
    ScrollTrigger.sort()
    ScrollTrigger.refresh()
  }, [pathname])

  // Smooth scrolling (Lenis) for the whole site, started once in the browser
  useEffect(() => { startSmoothScroll() }, [])

  // Text changes size when the font arrives, so measure scroll positions again
  useEffect(() => { document.fonts?.ready.then(() => ScrollTrigger.refresh()) }, [])

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-sun focus:px-4 focus:py-3">
        Skip to content
      </a>
      <Header />
      <main id="main" key={pathname}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/courses/:id" element={<CoursePage />} />
          <Route path="/consultation" element={<Consultation />} />
          <Route path="/reviews" element={<Reviews />} />
          <Route path="/videos" element={<Videos />} />
          <Route path="/videos/:topic" element={<Videos />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
