import { whatsappLink } from '../config/site.js'

const QUESTIONS = [
  { q: 'Do I need good grammar before I join?', a: 'No. You learn by listening, repeating and speaking. Grammar improves along the way.' },
  { q: 'Are classes online or in person?', a: 'Both. You can come to the academy in Bhopal or learn online from anywhere.' },
  { q: 'How do I join a course?', a: 'The Communication Mastery Program can be paid for online, straight from this website. For the other courses, send a WhatsApp message and the academy replies with the fee and timings.' },
  { q: 'Where is the academy?', a: 'Near Chahak Hospital, Moti Masjid, Bhopal.' },
]

export default function Questions() {
  return (
    <section className="bg-paper py-24 nav:py-36">
      <div className="wrap grid gap-10 nav:grid-cols-[1fr_1.4fr] nav:gap-16">
        <div>
          <h2 className="section-title max-w-[10ch]">Before you ask.</h2>
          <a href={whatsappLink('Hello, I have a question about your courses.')} target="_blank" rel="noreferrer" className="btn btn-line mt-8">Ask something else</a>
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
