import { Link } from '../../hooks/useRouter'
import { getCategory } from '../../data/portfolio'
import Photo from '../../components/Photo'
import Gallery from '../../components/Gallery'
import AlbumCard from '../../components/AlbumCard'

export default function CategoryPage({ slug }) {
  const c = getCategory(slug)
  return (
    <>
      <div className="relative">
        <Photo src={c.cover} alt="" className="h-[55svh] min-h-80 w-full" />
        <div className="absolute inset-0 on-dark flex items-end bg-gradient-to-t from-brand via-brand/50 to-transparent">
          <div className="wrap pb-8">
            <p className="eyebrow mb-3">{c.subtitle}</p>
            <h1 className="text-5xl sm:text-7xl">{c.title}</h1>
          </div>
        </div>
      </div>
      <section className="section pt-10"><div className="wrap">
        <p className="mb-12 max-w-2xl text-forest/70">{c.description}</p>
        {!c.available && <p className="bg-mist px-6 py-20 text-center font-serif text-3xl italic">Coming Soon</p>}
        {c.available && c.albums?.length > 0 && (
          <div className="mb-20">
            <h2 className="mb-8 text-4xl">Albums</h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {c.albums.map((a) => <AlbumCard key={a.title} album={a} />)}
            </div>
          </div>
        )}
        {c.available && c.photos.length > 0 && (
          <>
            <h2 className="mb-8 text-4xl">Highlights</h2>
            <Gallery photos={c.photos} />
          </>
        )}
        <Link to="/portfolio" className="btn mt-12">← Back to Portfolio</Link>
      </div></section>
    </>
  )
}
