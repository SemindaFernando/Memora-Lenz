import { services } from '../data/services'

export default function ServiceList() {
  return (
    <ul className="border-t border-forest/15">
      {services.map((s) => (
        <li key={s.title} className={`flex flex-col gap-2 border-b border-forest/15 py-6 sm:flex-row sm:items-center sm:justify-between ${s.available ? '' : 'opacity-55'}`}>
          <div>
            <h3 className="text-3xl">{s.title}</h3>
            <p className="text-sm text-forest/70">{s.text}</p>
          </div>
          <span className="eyebrow">{s.available ? 'Available' : 'Coming Soon'}</span>
        </li>
      ))}
    </ul>
  )
}
