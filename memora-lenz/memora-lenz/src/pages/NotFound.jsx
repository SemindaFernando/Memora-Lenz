import { Link } from '../hooks/useRouter'

export default function NotFound() {
  return (
    <section className="section text-center">
      <h1 className="mb-8 text-5xl">Page not found</h1>
      <Link to="/" className="btn">Back home</Link>
    </section>
  )
}
