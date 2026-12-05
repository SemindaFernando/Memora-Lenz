import { Link } from '../hooks/useRouter'
import { site, testimonials } from '../data/site'
import mark from '../assets/mark-light.png'
import Photo from '../components/Photo'
import Heading from '../components/Heading'
import CategoryGrid from '../components/CategoryGrid'
import ServiceList from '../components/ServiceList'
import VideoGrid from '../components/VideoGrid'
import ContactCTA from '../components/ContactCTA'

export default function Home() {
  return (
    <>
      <section className="on-dark relative flex min-h-svh items-end overflow-hidden bg-brand">
        {site.heroImage && (
          <>
            <Photo src={site.heroImage} className="absolute inset-0 h-full w-full" />
            <div className="absolute inset-0 bg-gradient-to-t from-brand via-brand/50 to-brand/10" />
          </>
        )}
        <div className="wrap relative pb-20 pt-32">
          <img src={mark} alt="" className="mb-10 w-28 sm:w-40" />
          <p className="eyebrow mb-4">By {site.owner}</p>
          <h1 className="text-6xl uppercase tracking-wide sm:text-8xl lg:text-9xl">{site.name}</h1>
          <p className="mb-8 mt-4 font-serif text-2xl italic sm:text-3xl">{site.tagline}</p>
          <div className="flex flex-wrap gap-4">
            <Link to="/portfolio" className="btn btn-light-solid">View portfolio</Link>
            <Link to="/contact" className="btn btn-light">Book a shoot</Link>
          </div>
        </div>
      </section>

      <section className="section"><div className="wrap text-center">
        <p className="mx-auto max-w-3xl font-serif text-3xl sm:text-4xl">Memora Lenz is a photography brand by {site.owner}, preserving events, concerts and graduations as stories you can return to.</p>
      </div></section>

      <section className="section pt-0"><div className="wrap">
        <Heading eyebrow="Explore" title="Categories" />
        <CategoryGrid />
      </div></section>

      <section className="section bg-mist"><div className="wrap grid items-center gap-12 md:grid-cols-2">
        <Photo src={site.profileImage} alt={site.owner} className="aspect-[4/5] w-full" />
        <div>
          <Heading eyebrow="About" title={site.owner} text="The photographer behind Memora Lenz, drawn to honest moments and the stories they carry." />
          <Link to="/about" className="btn">Read my story</Link>
        </div>
      </div></section>

      <section className="section"><div className="wrap">
        <Heading eyebrow="What I offer" title="Services" />
        <ServiceList />
        <Link to="/services" className="btn mt-10">Booking information</Link>
      </div></section>

      <section className="section pt-0"><div className="wrap">
        <Heading eyebrow="Motion" title="Videography" />
        <VideoGrid limit={2} />
        <Link to="/videography" className="btn mt-10">View films</Link>
      </div></section>

      {testimonials.length > 0 && (
        <section className="section pt-0"><div className="wrap">
          <Heading eyebrow="Kind words" title="Testimonials" />
          <div className="grid gap-8 md:grid-cols-3">
            {testimonials.map((t) => (
              <blockquote key={t.name} className="border-l border-forest pl-6">
                <p className="font-serif text-2xl italic">“{t.quote}”</p>
                <footer className="mt-4 text-sm text-forest/60">{t.name} · {t.event}</footer>
              </blockquote>
            ))}
          </div>
        </div></section>
      )}
      <ContactCTA />
    </>
  )
}
