// Photo එකතු කරන්න:
// 1. file එක public/images/<category>/ folder එකට දාන්න
// 2. පහළ photos list එකට { src, alt } එකතු කරන්න.
// src හිස් නම් placeholder එකක් පෙන්වයි.
const placeholders = (label, n) =>
  Array.from({ length: n }, (_, i) => ({ src: '', alt: `${label} photograph ${i + 1}` }))

// Album එකතු කරන්න: category එකේ albums list එකට මේ වගේ එකක් දාන්න
// { title: 'Album name', date: '2026 December', cover: '/images/events/cover.jpg', link: 'https://drive.google.com/...' }
// link එක Google Drive, Google Photos, Facebook album වගේ ඕනෑම URL එකක් වෙන්න පුළුවන්.
// link හිස් නම් button එක "Link coming soon" ලෙස පෙන්වයි.
const sampleAlbums = (label) => [1, 2, 3].map((n) => ({ title: `${label} album ${n}`, date: '', cover: '', link: '' }))

export const categories = [
  {
    slug: 'events', title: 'Events', subtitle: 'Event photography', available: true, cover: '',
    description: 'The people, the details and the moments in between.',
    albums: sampleAlbums('Event'),
    photos: placeholders('Event', 6),
    // photos: [{ src: '/images/events/01.jpg', alt: 'Guests laughing' }],
  },
  {
    slug: 'concerts', title: 'Concerts', subtitle: 'Live music photography', available: true, cover: '',
    description: 'Light, sound and energy, held still for a moment.',
    albums: sampleAlbums('Concert'),
    photos: placeholders('Concert', 6),
  },
  {
    slug: 'graduation', title: 'Graduation', subtitle: 'Graduation photography', available: true, cover: '',
    description: 'A milestone worth remembering for a lifetime.',
    albums: sampleAlbums('Graduation'),
    photos: placeholders('Graduation', 6),
  },
  { slug: 'portraits', title: 'Portraits', subtitle: 'Portrait photography', available: false, cover: '', description: 'Coming soon.', photos: [] },
  { slug: 'creative', title: 'Creative', subtitle: 'Creative photography', available: false, cover: '', description: 'Coming soon.', photos: [] },
]

export const getCategory = (slug) => categories.find((c) => c.slug === slug)
