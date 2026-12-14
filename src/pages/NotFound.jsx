import { Link } from 'react-router-dom'
import Seo from '../components/Seo.jsx'
import { site } from '../config/site.js'

export default function NotFound() {
  return (
    <section className="wrap grid min-h-[70svh] content-center justify-items-start py-20">
      <Seo title={`Page not found | ${site.name}`} hidden />
      <h1 className="max-w-[12ch] text-6xl font-extrabold leading-none tracking-tight nav:text-8xl">This page went quiet.</h1>
      <p className="mt-5 text-lg text-ink-soft">The address may be wrong, or the page has moved.</p>
      <Link to="/" className="btn btn-sun mt-8">Go to the home page</Link>
    </section>
  )
}
