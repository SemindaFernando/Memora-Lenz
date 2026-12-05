import SocialLinks from './SocialLinks'
import { site } from '../data/site'
import mark from '../assets/mark-light.png'

export default function Footer() {
  return (
    <footer className="on-dark bg-brand py-14">
      <div className="wrap flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div>
          <img src={mark} alt="Memora Lenz logo" className="mb-6 w-16" />
          <p className="font-serif text-3xl uppercase tracking-[0.15em]">{site.name}</p>
          <p className="font-serif text-lg italic text-bone/80">{site.tagline}</p>
        </div>
        <SocialLinks />
      </div>
      <p className="wrap mt-10 text-xs text-bone/70">© {new Date().getFullYear()} {site.name} by {site.owner}. All rights reserved.</p>
    </footer>
  )
}
