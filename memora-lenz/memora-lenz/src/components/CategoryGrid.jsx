import { Link } from '../hooks/useRouter'
import { categories } from '../data/portfolio'
import Photo from './Photo'

export default function CategoryGrid() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
      {categories.map((c, i) => (
        <Link key={c.slug} to={`/portfolio/${c.slug}`} className={`group relative block overflow-hidden ${i < 3 ? 'lg:col-span-2' : 'lg:col-span-3'}`}>
          <Photo src={c.cover} alt={c.title} className="h-72 w-full transition duration-500 group-hover:scale-[1.03]" />
          <div className="absolute inset-0 on-dark flex flex-col justify-end bg-gradient-to-t from-brand via-brand/50 to-transparent p-6">
            {!c.available && <p className="eyebrow mb-2">Coming Soon</p>}
            <h3 className="text-3xl group-hover:underline">{c.title}</h3>
            <p className="text-sm text-bone/80">{c.subtitle}</p>
          </div>
        </Link>
      ))}
    </div>
  )
}
