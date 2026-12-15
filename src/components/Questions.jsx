import { Link } from 'react-router-dom'
import { whatsappLink } from '../config/site.js'

const QUESTIONS = [
  { q: 'Is it only about English?', a: 'No. English and communication are one part. Mohsin sir also helps with personal growth and discipline, content creation and career direction.' },
  { q: 'How do I book a one-to-one call?', a: <>Go to the <Link to="/consultation" className="font-semibold text-ink underline underline-offset-4">Consultation</Link> page and press Book a call. You choose a time on the booking page.</> },
  { q: 'Do I need good grammar before I join the course?', a: 'No. You learn by listening, repeating and speaking. Grammar improves along the way.' },
  { q: 'Are classes online or in person?', a: 'Both. You can come to the academy in Bhopal or learn online from anywhere.' },
  { q: 'How do I join the course?', a: 'The Communication Mastery Program can be paid for online, straight from this website. For one-to-one help with your career, content or personal life, book a consultation.' },
  { q: 'Where is the academy?', a: 'Near Chahak Hospital, Moti Masjid, Bhopal.' },
]

export default function Questions() {
  return (
    <section className="bg-paper py-24 nav:py-36">
      <div className="wrap grid gap-10 nav:grid-cols-[1fr_1.4fr] nav:gap-16">
        <div>
          <h2 className="section-title max-w-[10ch]">Before you ask.</h2>
          <a href={whatsappLink('Hello, I have a question.')} target="_blank" rel="noreferrer" className="btn btn-line mt-8">Ask something else</a>
        </div>
        <div>
          {QUESTIONS.map(({ q, a }) => (
            <details key={q} className="question">
              <summary>{q}</summary>
              <p className="max-w-[58ch] pb-6 text-lg leading-relaxed text-ink-soft">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
