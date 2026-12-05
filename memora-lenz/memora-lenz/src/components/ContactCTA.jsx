import { Link } from '../hooks/useRouter'

export default function ContactCTA() {
  return (
    <section className="section bg-mist text-center">
      <div className="wrap">
        <p className="eyebrow mb-4">Bookings</p>
        <h2 className="mb-8 text-4xl sm:text-6xl">Let’s hold on to your story.</h2>
        <Link to="/contact" className="btn btn-solid">Make an enquiry</Link>
      </div>
    </section>
  )
}
