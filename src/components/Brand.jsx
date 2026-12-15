import { Link } from 'react-router-dom'
import { site } from '../config/site.js'

export default function Brand({ onClick }) {
  return (
    <Link to="/" onClick={onClick} aria-label={`${site.name}, home`} className="inline-flex min-h-11 items-center">
      {site.logo
        ? <img src={site.logo} alt="" className="h-11 w-auto" />
        : (
          <span className="whitespace-nowrap text-[1.35rem] font-extrabold leading-none tracking-tight min-[24rem]:text-[1.5rem] min-[72rem]:text-[1.8rem]">
            Mohsin <span className="text-sky-deep">Bin Javed</span>
          </span>
        )}
    </Link>
  )
}
