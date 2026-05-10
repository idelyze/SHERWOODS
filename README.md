# Sherwoods – Multi Cuisine Restaurant & Bar
### Premium React Website

## Tech Stack
- React 18
- Vite
- Tailwind CSS
- Google Fonts (Cormorant Garamond + Outfit)
- CSS animations with IntersectionObserver (no heavy animation library)

## Project Structure

```
sherwoods/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── src/
    ├── main.jsx          ← Entry point
    ├── App.jsx           ← Root with routing
    ├── index.css         ← Global styles + Tailwind
    ├── utils.js          ← Shared constants & useInView hook
    ├── components/
    │   ├── Navbar.jsx
    │   ├── Footer.jsx
    │   ├── FadeUp.jsx        ← Scroll-triggered fade animation
    │   └── SectionHeader.jsx ← Reusable section headers
    └── pages/
        ├── HomePage.jsx   ← Hero, Experience, Dishes, Events, Gallery strip, Testimonials, Map
        ├── MenuPage.jsx   ← Categorized menu with tabs
        ├── EventsPage.jsx ← Detailed event cards
        ├── GalleryPage.jsx ← Masonry image grid
        └── ContactPage.jsx ← Reservation form + contact info
```

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Build for production
npm run build

# 4. Preview production build
npm run preview
```

## Pages
| Page | Description |
|------|-------------|
| Home | Full landing page with all sections |
| Menu | 6 categories: North Indian, Asian, Italian, Starters, Mocktails, Desserts |
| Events | New Year Gala, Valentine's Dinner, Cricket Screening, Private Events |
| Gallery | Masonry image grid |
| Contact | Reservation form + contact details |

## Customisation

### Images
Replace Unsplash URLs in each page file with your own photos:
- `src/pages/HomePage.jsx` – Hero background, dish images, event images
- `src/pages/GalleryPage.jsx` – Gallery images
- `src/pages/EventsPage.jsx` – Event banner images

### Menu Items & Prices
Edit `src/pages/MenuPage.jsx` → `MENU_DATA` object

### Contact Details
Already set to:
- **Address:** Plot No.2/110, Canal Road, Bawadiya Kalan, Bhopal
- **Phone:** +91 92442 91400
- **Hours:** 11:00 AM – 11:59 PM Daily

### Colors
Edit `src/utils.js` for brand colors:
```js
export const GOLD = '#c9a84c'
export const CREAM = '#f0ebe0'
export const BG = '#060906'
```

## Deployment

### Netlify (Recommended)
1. Push to GitHub
2. Connect repo on netlify.com
3. Build command: `npm run build`
4. Publish directory: `dist`

### Vercel
```bash
npm i -g vercel
vercel
```

## Notes
- Reservation form is frontend-only. To make it functional, connect it to:
  - WhatsApp API (wa.me link)
  - EmailJS (free email service)
  - Your own backend / Firebase
- All images use Unsplash CDN — replace with your own restaurant photos for production
