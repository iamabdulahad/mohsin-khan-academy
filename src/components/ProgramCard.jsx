import { Link } from 'react-router-dom'
import { program } from '../config/program.js'
import Video from './Video.jsx'

// The program with its video. Used on the Home and Program pages.
export default function ProgramCard() {
  return (
    <article className="grid gap-8 rounded-3xl bg-ink p-5 text-paper nav:grid-cols-[1.35fr_1fr] nav:items-center nav:gap-12 nav:p-8">
      <Video {...program.trailer} showTitle={false} />
      <div className="px-1 pb-3 nav:p-0 nav:pr-4">
        <p className="font-semibold text-sun">{program.kind}</p>
        <h2 className="mt-2 text-3xl font-extrabold leading-tight tracking-tight nav:text-5xl nav:leading-[1.05]">{program.name}</h2>
        <p className="mt-4 text-lg leading-relaxed text-paper/85">{program.summary}</p>
        <p className="mt-5 text-lg"><b className="text-2xl">{program.price}</b> for 2 months, live</p>
        <Link to={program.path} className="btn btn-sun mt-7 hover:bg-paper! hover:text-ink!">Course details</Link>
      </div>
    </article>
  )
}
