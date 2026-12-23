import Seo, { Facts } from '../components/Seo.jsx'
import { site } from '../config/site.js'
import Hero from '../components/Hero.jsx'
import AboutHim from '../components/AboutHim.jsx'
import LifeAreas from '../components/LifeAreas.jsx'
import ProgramCard from '../components/ProgramCard.jsx'
import StudentReels from '../components/StudentReels.jsx'
import MeetBand from '../components/MeetBand.jsx'
import Questions from '../components/Questions.jsx'

const ACADEMY = {
  '@type': ['EducationalOrganization', 'LocalBusiness'],
  name: site.name,
  ...(site.url && { url: site.url, image: `${site.url}/share.jpg` }),
  telephone: site.phone,
  email: site.email,
  address: { '@type': 'PostalAddress', streetAddress: 'Near Chahak Hospital, Moti Masjid', addressLocality: 'Bhopal', addressRegion: 'Madhya Pradesh', addressCountry: 'IN' },
  founder: { '@type': 'Person', name: 'Mohsin Bin Javed' },
  sameAs: site.social.map(({ href }) => href),
}

export default function Home() {
  return (
    <>
      <Seo title="Mohsin Bin Javed | Transform your whole life" description={`Mohsin Bin Javed has changed ${site.livesChanged} lives. A two-month live program for your communication, personal life and business, and one-to-one consultation. Join online from anywhere.`} path="/" />
      <Facts data={ACADEMY} />
      <Hero />
      <AboutHim />
      <LifeAreas />
      <section aria-label="The program" className="bg-paper py-20 nav:py-32"><div className="wrap"><ProgramCard /></div></section>
      <StudentReels />
      <MeetBand />
      <Questions />
    </>
  )
}
