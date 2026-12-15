import Seo, { Facts } from '../components/Seo.jsx'
import { site } from '../config/site.js'
import Hero from '../components/Hero.jsx'
import TeachersPen from '../components/TeachersPen.jsx'
import LifeAreas from '../components/LifeAreas.jsx'
import BeyondEnglish from '../components/BeyondEnglish.jsx'
import ConsultBand from '../components/ConsultBand.jsx'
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
  founder: { '@type': 'Person', name: 'Mohsin Bin Javed' },
  sameAs: site.social.map(({ href }) => href),
}

export default function Home() {
  return (
    <>
      <Seo title="Mohsin Bin Javed | Communication, Personal Growth and Career, Bhopal" description="Mohsin Bin Javed helps you speak with confidence, find your career direction, start creating content and live with discipline. Courses and one-to-one guidance, in Bhopal and online." path="/" />
      <Facts data={ACADEMY} />
      <Hero />
      <LifeAreas />
      <BeyondEnglish />
      <TeachersPen />
      <CourseNotebooks />
      <ConsultBand />
      <ClassVideo />
      <FounderStory />
      <Questions />
    </>
  )
}
