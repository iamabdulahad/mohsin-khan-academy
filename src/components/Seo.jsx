import { site } from '../config/site.js'

// Title, description and sharing details of a page. React moves these into the page head.
// `path` ends with a slash, because that is the address the finished pages are served at.
export default function Seo({ title, description, path, hidden = false }) {
  const address = site.url && path ? `${site.url}${path}` : null
  return (
    <>
      <title>{title}</title>
      {description && <meta name="description" content={description} />}
      {hidden && <meta name="robots" content="noindex" />}
      {address && <link rel="canonical" href={address} />}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={site.name} />
      <meta property="og:title" content={title} />
      {description && <meta property="og:description" content={description} />}
      {address && <meta property="og:url" content={address} />}
      {/* Sharing apps only accept a full address for the picture */}
      {site.url && <meta property="og:image" content={`${site.url}/share.jpg`} />}
      {site.url && <meta name="twitter:card" content="summary_large_image" />}
    </>
  )
}

// Facts for search engines, in the format Google reads
export function Facts({ data }) {
  const json = JSON.stringify({ '@context': 'https://schema.org', ...data }).replace(/</g, '\\u003c')
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
}
