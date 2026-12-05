import { site } from '../data/site'
import Photo from '../components/Photo'
import Heading from '../components/Heading'
import SocialLinks from '../components/SocialLinks'
import ContactCTA from '../components/ContactCTA'

// මේ text ඔයාගේම වචනවලින් වෙනස් කරන්න
const sections = [
  ['My Photography Journey', 'Photography began as a way of keeping moments from slipping away. Memora Lenz is where that habit grew into a craft.'],
  ['Creative Vision', 'Photographs should feel the way the moment felt: natural light, real expressions and room for the story to speak.'],
  ['Photography Experience', 'Current work focuses on events, concerts and graduations, with portraits and creative projects coming next.'],
]
const tools = [] // උදා: ['Camera body', 'Lens', 'Editing software'] — හිස් නම් hide වේ

export default function About() {
  return (
    <>
      <section className="section"><div className="wrap grid gap-12 md:grid-cols-2">
        <Photo src={site.profileImage} alt={site.owner} className="aspect-[4/5] w-full" />
        <div>
          <Heading as="h1" eyebrow="About" title={site.owner} text={`I am ${site.owner}, the photographer behind ${site.name}. ${site.tagline}`} />
          {sections.map(([title, text]) => (
            <div key={title} className="mb-10">
              <h2 className="mb-2 text-3xl">{title}</h2>
              <p className="text-forest/70">{text}</p>
            </div>
          ))}
          {tools.length > 0 && (
            <div className="mb-10">
              <h2 className="mb-2 text-3xl">Creative Tools</h2>
              <ul className="text-forest/70">{tools.map((t) => <li key={t}>{t}</li>)}</ul>
            </div>
          )}
          <SocialLinks />
        </div>
      </div></section>
      <ContactCTA />
    </>
  )
}
