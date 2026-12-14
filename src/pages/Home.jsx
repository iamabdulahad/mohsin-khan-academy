import Seo, { Facts } from '../components/Seo.jsx'
import { site } from '../config/site.js'
import Hero from '../components/Hero.jsx'
import TeachersPen from '../components/TeachersPen.jsx'
import VoiceLevels from '../components/VoiceLevels.jsx'
import CourseNotebooks from '../components/CourseNotebooks.jsx'
import ClassVideo from '../components/ClassVideo.jsx'
import FounderStory from '../components/FounderStory.jsx'
import Questions from '../components/Questions.jsx'

const ACADEMY = {
  '@type': ['EducationalOrganization', 'LocalBusiness'],
  name: site.name,
  ...(site.url && { url: site.url, image: `${site.url}/share.jpg` }),
  telephone: site.phone,
  email: site.email,
  address: { '@type': 'PostalAddress', streetAddress: 'Near Chahak Hospital, Moti Masjid', addressLocality: 'Bhopal', addressRegion: 'Madhya Pradesh', addressCountry: 'IN' },
  founder: { '@type': 'Person', name: 'Mohsin Khan' },
  sameAs: site.social.map(({ href }) => href),
}

export default function Home() {
  return (
    <>
      <Seo title="Mohsin Khan Academy | Spoken English and Communication, Bhopal" description="Learn to speak English with confidence at Mohsin Khan Academy. Spoken English, communication and personality development, in Bhopal and online." path="/" />
      <Facts data={ACADEMY} />
      <Hero />
      <TeachersPen />
      <VoiceLevels />
      <CourseNotebooks />
      <ClassVideo />
      <FounderStory />
      <Questions />
    </>
  )
}
