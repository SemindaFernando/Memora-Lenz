import { useState } from 'react'
import Heading from '../components/Heading'
import SocialLinks, { whatsappUrl } from '../components/SocialLinks'
import { site } from '../data/site'
import { services } from '../data/services'

export default function Contact() {
  const [note, setNote] = useState('')

  // Backend නැහැ: form එක WhatsApp හෝ email message එකක් ලෙස විවෘත වේ
  function submit(e) {
    e.preventDefault()
    const channel = e.nativeEvent.submitter?.value || 'whatsapp'
    const f = Object.fromEntries(new FormData(e.currentTarget))
    const body = `Name: ${f.name}\nContact: ${f.contact}\nService: ${f.service}\nDate: ${f.date || '-'}\n\n${f.message}`
    if (channel === 'whatsapp' && site.whatsapp) window.open(whatsappUrl(body), '_blank', 'noopener')
    else if (channel === 'email' && site.email) window.location.href = `mailto:${site.email}?subject=${encodeURIComponent('Booking enquiry')}&body=${encodeURIComponent(body)}`
    else return setNote('This contact option is not set up yet.')
    setNote('Your message is ready. Please press send in the app that opens.')
  }

  return (
    <section className="section"><div className="wrap grid gap-16 lg:grid-cols-2">
      <div>
        <Heading as="h1" eyebrow="Contact" title="Make an enquiry" text="Tell me about your occasion and the date you have in mind." />
        <SocialLinks />
        {site.location && <p className="mt-8 text-forest/70">{site.location}</p>}
      </div>
      <form onSubmit={submit} className="space-y-6">
        <input className="field" name="name" required placeholder="Your name" aria-label="Your name" />
        <input className="field" name="contact" required placeholder="Phone or email" aria-label="Phone or email" />
        <select className="field [&>option]:bg-paper" name="service" aria-label="Service">
          {services.filter((s) => s.available).map((s) => <option key={s.title}>{s.title}</option>)}
          <option>Other</option>
        </select>
        <label className="block text-sm text-forest/60">Event date
          <input className="field" type="date" name="date" />
        </label>
        <textarea className="field" name="message" rows="4" required placeholder="Your message" aria-label="Your message" />
        <div className="flex flex-wrap gap-4">
          <button className="btn btn-solid" value="whatsapp">Send via WhatsApp</button>
          <button className="btn" value="email">Send via Email</button>
        </div>
        <p role="status" className="text-sm text-forest">{note}</p>
      </form>
    </div></section>
  )
}
