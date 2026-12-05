import Heading from '../components/Heading'
import CategoryGrid from '../components/CategoryGrid'

export default function Portfolio() {
  return (
    <section className="section"><div className="wrap">
      <Heading as="h1" eyebrow="Portfolio" title="Explore the collection" />
      <CategoryGrid />
    </div></section>
  )
}
