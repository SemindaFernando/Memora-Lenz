# Memora Lenz

## Getting Started

Make sure Node.js 20 or later is installed, then run:

```bash
npm install
npm run dev
```

## Adding Your Content

Update the following files to add or customize your website content:

- `src/data/site.js` – WhatsApp, email, Instagram, Facebook, location, hero/profile photos, testimonials, and videos.
- `src/data/portfolio.js` – Category cover images, albums (cover images and links), and gallery photos.
- `src/data/services.js` – Photography and videography services.
- `src/components/Loader.jsx` – Loading screen settings (you can customize the loading duration).
- `src/pages/About.jsx` – Your personal story (currently contains draft text) and photography equipment.

### Image Optimization

Before uploading photos, optimize them for web use:

- Recommended maximum dimension: 2000px on the longest side.
- Recommended file size: Under 500KB per image.

This helps improve website loading speed and overall performance.

## Deployment

Push your project to GitHub, then import the repository into **Vercel** or **Netlify**.

Use the following build settings:

- **Build Command:** `npm run build`
- **Output Directory:** `dist`
