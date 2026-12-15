import { useRef, useState } from 'react'
import { gsap, useGSAP } from '../lib/gsap.js'
import { courses } from '../config/courses.js'
import { whatsappLink } from '../config/site.js'

const UNSURE = 'unsure'
const CONSULT = 'consultation'
const PLACES = [
  { id: 'bhopal', label: 'In Bhopal', text: 'I would like to come to the academy in Bhopal.' },
  { id: 'online', label: 'Online', text: 'I would like to learn online.' },
]

function Choice({ name, value, label, checked, onChange }) {
  return (
    <label className="choice">
      <input type="radio" name={name} value={value} checked={checked} onChange={() => onChange(value)} className="sr-only" />
      {label}
    </label>
  )
}

// Writes the WhatsApp message from a few answers. Nothing is stored or sent from this page.
export default function MessageWriter() {
  const root = useRef(null)
  const [course, setCourse] = useState(UNSURE)
  const [place, setPlace] = useState('bhopal')
  const [name, setName] = useState('')

  const chosen = courses.find((item) => item.id === course)
  const message = [
    name.trim() ? `Hello, my name is ${name.trim()}.` : 'Hello,',
    chosen ? `I am interested in ${chosen.name}.`
      : course === CONSULT ? 'I would like a one-to-one consultation with Mohsin sir.'
        : 'please help me choose the right course.',
    PLACES.find((item) => item.id === place).text,
    'Please send me the details.',
  ].join(' ')

  // The chat bubble gives a small nod when an answer changes it
  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo('.chat-bubble', { scale: 0.94 }, { scale: 1, duration: 0.45, ease: 'back.out(2.2)' })
    })
  }, { scope: root, dependencies: [course, place], revertOnUpdate: true })

  return (
    <div ref={root} className="grid gap-12 nav:grid-cols-[1.15fr_1fr] nav:items-start nav:gap-16">
      <div className="grid gap-9">
        <fieldset>
          <legend className="mb-3 text-xl font-bold">What are you interested in?</legend>
          <div className="flex flex-wrap gap-3">
            {courses.map(({ id, name: label }) => <Choice key={id} name="course" value={id} label={label} checked={course === id} onChange={setCourse} />)}
            <Choice name="course" value={CONSULT} label="One-to-one consultation" checked={course === CONSULT} onChange={setCourse} />
            <Choice name="course" value={UNSURE} label="I am not sure yet" checked={course === UNSURE} onChange={setCourse} />
          </div>
        </fieldset>
        <fieldset>
          <legend className="mb-3 text-xl font-bold">Where would you like to learn?</legend>
          <div className="flex flex-wrap gap-3">
            {PLACES.map(({ id, label }) => <Choice key={id} name="place" value={id} label={label} checked={place === id} onChange={setPlace} />)}
          </div>
        </fieldset>
        <div>
          <label htmlFor="your-name" className="mb-3 block text-xl font-bold">Your name (optional)</label>
          <input
            id="your-name"
            type="text"
            autoComplete="name"
            maxLength={60}
            value={name}
            onChange={(event) => setName(event.target.value)}
            className="min-h-13 w-full max-w-md rounded-lg border-2 border-ink bg-paper px-4 text-lg"
          />
        </div>
      </div>

      <div className="rounded-2xl bg-ink p-6 nav:p-8">
        <p className="text-paper">Your message</p>
        <p className="chat-bubble">{message}</p>
        <a href={whatsappLink(message)} target="_blank" rel="noreferrer" className="btn btn-sun mt-8 w-full hover:bg-paper! hover:text-ink!">Open in WhatsApp</a>
        <p className="mt-4 text-paper/80">You can change it before you press send.</p>
      </div>
    </div>
  )
}
