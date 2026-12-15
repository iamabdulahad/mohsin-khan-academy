import { Link } from 'react-router-dom'
import CallRing from './CallRing.jsx'

export default function ConsultBand() {
  return (
    <section className="bg-sky py-20 nav:py-28">
      <div className="wrap grid gap-10 nav:grid-cols-[auto_1fr_auto] nav:items-center nav:gap-14">
        <CallRing className="size-24 nav:size-32" aria-hidden="true">1:1</CallRing>
        <div>
          <h2 className="max-w-[18ch] text-4xl font-extrabold leading-none tracking-tight nav:text-6xl">Want guidance just for you?</h2>
          <p className="mt-4 max-w-[52ch] text-lg leading-relaxed">Book a one-to-one call with Mohsin sir about your career, content, communication or personal life.</p>
        </div>
        <Link to="/consultation" className="btn justify-self-start bg-ink text-paper hover:bg-paper hover:text-ink">Book a consultation</Link>
      </div>
    </section>
  )
}
