# Memora Lenz

## Run කරන්න
Node.js 20+ install කරලා:

    npm install
    npm run dev

## ඔයාගේ content දාන්න
- `src/data/site.js` – WhatsApp, email, Instagram, Facebook, location, hero/profile photo, testimonials, videos
- `src/data/portfolio.js` – category covers සහ albums (cover + link) සහ gallery photos
- `src/data/services.js` – services
- `src/components/Loader.jsx` – loading screen (කාලය වෙනස් කරන්න පුළුවන්)
- `src/pages/About.jsx` – ඔයාගේ story (දැනට තියෙන්නේ draft text) සහ equipment

Photos upload කරන්න කලින් web size එකට අඩු කරන්න (දිග පැත්ත 2000px පමණ, 500KB ට අඩු).

## Deploy
GitHub එකට push කරලා Vercel හෝ Netlify එකේ import කරන්න.
Build command: `npm run build`, output folder: `dist`.
