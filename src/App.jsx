import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { ScrollTrigger } from './lib/gsap.js'
import { scrollToTop, startSmoothScroll } from './lib/smooth.js'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import Program from './pages/Program.jsx'
import ProgramDetails from './pages/ProgramDetails.jsx'
import Testimonials from './pages/Testimonials.jsx'
import About from './pages/About.jsx'
import Contact from './pages/Contact.jsx'
import Meet from './pages/Meet.jsx'
import { program } from './config/program.js'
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
          <Route path="/program" element={<Program />} />
          <Route path={program.path} element={<ProgramDetails />} />
          <Route path="/meet" element={<Meet />} />
          <Route path="/testimonials" element={<Testimonials />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
