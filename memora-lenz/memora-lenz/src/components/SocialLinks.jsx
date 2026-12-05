import { site } from '../data/site'

export const whatsappUrl = (text) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`

export default function SocialLinks() {
  const items = [
    ['WhatsApp', site.whatsapp && whatsappUrl('Hello Memora Lenz, I would like to make an enquiry.')],
    ['Instagram', site.instagram],
    ['Facebook', site.facebook],
    ['Email', site.email && `mailto:${site.email}`],
  ].filter(([, url]) => url)
  if (!items.length) return <p className="text-sm opacity-70">Social links coming soon.</p>
  return (
    <ul className="flex flex-wrap gap-6">
      {items.map(([label, url]) => (
        <li key={label}><a href={url} target="_blank" rel="noreferrer" className="text-xs uppercase tracking-[0.2em] hover:underline">{label}</a></li>
      ))}
    </ul>
  )
}
