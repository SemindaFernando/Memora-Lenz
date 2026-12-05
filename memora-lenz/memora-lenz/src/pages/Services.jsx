import Heading from '../components/Heading'
import ServiceList from '../components/ServiceList'
import ContactCTA from '../components/ContactCTA'
import { bookingSteps } from '../data/services'

export default function Services() {
  return (
    <>
      <section className="section"><div className="wrap">
        <Heading as="h1" eyebrow="Services" title="Photography services" />
        <ServiceList />
        <h2 className="mb-8 mt-20 text-4xl">How booking works</h2>
        <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {bookingSteps.map(([title, text], i) => (
            <li key={title} className="border-t border-forest pt-4">
              <p className="eyebrow">Step {i + 1}</p>
              <h3 className="my-2 text-2xl">{title}</h3>
              <p className="text-sm text-forest/70">{text}</p>
            </li>
          ))}
        </ol>
      </div></section>
      <ContactCTA />
    </>
  )
}
