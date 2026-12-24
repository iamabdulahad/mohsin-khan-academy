import { Link } from 'react-router-dom'
import { program } from '../config/program.js'
import { whatsappLink } from '../config/site.js'

const link = 'font-semibold text-ink underline underline-offset-4'

const QUESTIONS = [
  { q: 'I feel confused about my life. Is this for me?', a: 'Yes. The program is made for people who feel stuck and want a clear direction. You start from where you are now.' },
  { q: 'What will I work on?', a: 'Three things: how you communicate, how you manage your personal life with Islamic values, and how to understand and start a business, including content creation.' },
  { q: 'How is this different from motivation?', a: 'Motivation fades after a few days. Here you get live classes and daily practice for two months, so you build habits instead of waiting for a good mood.' },
  { q: 'Do I need any experience before I join?', a: 'No. You don’t need business knowledge, a following or confidence in speaking. You need to attend and practise.' },
  { q: 'Are the classes live?', a: 'Yes. The classes are live for two hours every day. Join online from anywhere, or in person at the academy in Bhopal.' },
  { q: 'How do I join?', a: <>Open the <Link to={program.path} className={link}>program page</Link> and press Access this course. You pay {program.price} securely on Razorpay.</> },
  { q: 'Can I talk to Mohsin sir personally?', a: <>Yes. Go to <Link to="/meet" className={link}>Meet</Link> and book a one-to-one consultation.</> },
]

export default function Questions() {
  return (
    <section className="bg-paper py-20 nav:py-32">
      <div className="wrap grid gap-10 nav:grid-cols-[1fr_1.4fr] nav:gap-16">
        <div>
          <h2 className="section-title max-w-[12ch]">From a confused life to a well-mannered life.</h2>
          <p className="mt-5 max-w-[36ch] text-lg leading-relaxed text-ink-soft">The questions people ask before they begin.</p>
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
