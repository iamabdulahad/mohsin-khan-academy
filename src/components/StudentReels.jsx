import { Link } from 'react-router-dom'
import { isRealReel, reels } from '../config/testimonials.js'
import Reels from './Reels.jsx'

const real = reels.filter(isRealReel)

// Real student videos only, for the Home and program pages. The Testimonials page shows everything.
export default function StudentReels() {
  if (!real.length) return null
  return (
    <section className="bg-mist pt-20 nav:pt-28">
      <div className="wrap flex flex-wrap items-end justify-between gap-6">
        <h2 className="section-title max-w-[16ch]">Hear from other participants.</h2>
        <Link to="/testimonials" className="btn btn-line">All testimonials</Link>
      </div>
      <Reels reels={real} />
    </section>
  )
}
