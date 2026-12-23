import { site } from '../config/site.js'

// His photo standing in a coloured frame. Change the photo once in site.js.
export default function Portrait({ className = '', imgClass = 'w-[86%]' }) {
  return (
    <div className={`portrait flex items-end ${className}`}>
      <img {...site.photo} loading="lazy" className={imgClass} />
    </div>
  )
}
