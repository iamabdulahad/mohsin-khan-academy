import { Link } from 'react-router-dom'
import { site } from '../config/site.js'

export default function Brand({ onClick }) {
  return (
    <Link to="/" onClick={onClick} aria-label={`${site.name}, home`} className="inline-flex min-h-11 items-center">
      {site.logo
        ? <img src={site.logo} alt="" className="h-11 w-auto" />
        : <span className="text-lg leading-none tracking-tight"><b className="font-extrabold">Mohsin Khan</b> <span className="font-normal">Academy</span></span>}
    </Link>
  )
}
