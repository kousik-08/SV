# SV Dynamic Constro - Web Application

## Project Overview
Modern, cinematic web application for SV Dynamic Constro - a construction and real estate development company showcasing their flagship residential development portal.

## Features
- Sticky glassmorphic navbar with logo and navigation
- Hero section with interactive background carousel (4 slides)
- Scroll-triggered section reveals and subtle hero parallax
- Interactive 3D tilt cards and animated carousel transitions
- Tailwind CSS utilities generated through PostCSS
- Project portal featuring 10 image-backed homes and residential plots
- Individual house detail pages at `/houses/:id` with photo gallery and tour inquiry
- 3 interactive carousels (buildings, infrastructure, testimonials)
- About section with 4-pillar feature grid
- Contact form with validation and success toast
- Professional footer with quick links and social icons

## Color Palette
- Deep Charcoal: `#121417`
- Architectural Gold: `#C99A4E`
- Slate Gray: `#2A2E35`
- Crisp Off-White: `#F8F7F4`

## Typography
- Display: Syne / Plus Jakarta Sans (bold modern sans-serif)
- Body: Inter (clean body font)

## Centralized Data
All content, stats, project listings, and carousel images are in `src/data/mockData.js` with `// REPLACE IMAGE URL HERE` comments for easy customization.
The custom vector brand mark is available at `public/sv-dynamic-constro-logo.svg`.

## Available Scripts
- `npm run dev` - Start development server at http://localhost:5173
- `npm run build` - Build for production

## Project Structure
```
index.html                  ← Vite HTML entry point
src/
├─ main.jsx                 ← React application bootstrap
├─ App.jsx                  ← Root page composition
├─ data/
│  └─ mockData.js          ← All centralized content
├─ pages/
│  └─ HouseDetails.jsx      ← Individual home details and photo gallery
├─ components/
│  ├─ Navbar.jsx           ← Sticky glassmorphic navbar
│  ├─ Hero.jsx             ← Interactive background carousel
│  ├─ ProjectPortal.jsx    ← Featured homes and plot listings
│  ├─ Carousel.jsx         ← 3 interactive carousels
│  ├─ AboutSection.jsx     ← 4-pillar feature grid
│  ├─ ContactSection.jsx   ← Split contact form + details
│  └─ Footer.jsx           ← Professional footer
└─ styles/
   └─ globals.css          ← Custom CSS animations/variables
```

## Customization
1. Update `PROPERTY_IMAGES` in `src/data/mockData.js` to use your own architectural photos.
2. Edit project data, stats, testimonials, and about section content in the same file.
3. Modify colors in `tailwind.config.js` and `globals.css`.

# SV