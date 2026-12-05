import Heading from '../components/Heading'
import VideoGrid from '../components/VideoGrid'
import ContactCTA from '../components/ContactCTA'

export default function Videography() {
  return (
    <>
      <section className="section"><div className="wrap">
        <Heading as="h1" eyebrow="Videography" title="Cinematic films" text="Films and video projects by Memora Lenz." />
        <VideoGrid />
      </div></section>
      <ContactCTA />
    </>
  )
}
