# Magpie Embroidery - Deployment Guide

## Overview
This is a Next.js 15 portfolio site for Magpie Embroidery, built with React 18, Tailwind CSS, and a custom dark aesthetic design.

## Features
- ✨ Intimate, gallery-focused design
- 🎨 Dark theme with gold/jewel tone accents
- 📱 Fully responsive (mobile-first)
- ⚡ Next.js 15 optimizations
- 🎭 Smooth animations and transitions
- 📸 Portfolio gallery with hover effects
- 🔗 Easy customization for real images

## Design System
- **Colors**: Dark base (#1a1a1a) with accent gold (#d4af37)
- **Typography**: Playfair Display (headings), Inter (body)
- **Fonts**: Imported from Google Fonts
- **Theme**: Fully customizable via `tailwind.config.ts`

## Deploy to Vercel

### Option 1: Using Vercel CLI
```bash
npm install -g vercel
vercel
```

### Option 2: Push to GitHub and Connect to Vercel
1. Create a GitHub repository:
```bash
git remote add origin https://github.com/yourusername/magpie-embroidery.git
git branch -M main
git push -u origin main
```

2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Select your GitHub repository
5. Deploy!

## Post-Deployment

### Connect Domain
1. In Vercel dashboard, go to Settings → Domains
2. Add `magpieembroidery.com`
3. Update DNS records as instructed

### Update Real Images
Replace placeholder gallery items in `components/Portfolio.tsx` with real embroidery images:
```tsx
// Import images
import image1 from "@/public/piece-1.jpg";

// In component:
<Image
  src={image1}
  alt="Piece Title"
  fill
  className="object-cover"
/>
```

### Update Contact Form
Currently the contact form is static. To make it functional:
1. Use a service like Formspree, Brevo, or Mailgun
2. Or implement a backend endpoint

## Environment Variables
None required for the basic setup. Optional for future enhancements:
- `NEXT_PUBLIC_SITE_URL` - for meta tags
- Form submission service credentials

## Customization

### Colors
Edit `app/globals.css`:
```css
--accent-gold: #d4af37;
--accent-jewel-teal: #2a4d4d;
/* etc */
```

### Content
- Hero tagline: `components/Hero.tsx`
- About text: `components/About.tsx`
- Services: `components/Services.tsx`
- Contact info: `components/Contact.tsx`

### Typography
Fonts configured in `app/layout.tsx` and `tailwind.config.ts`

## Local Development
```bash
npm install
npm run dev
# Open http://localhost:3000
```

## Build & Test
```bash
npm run build
npm start
```

## Project Structure
```
.
├── app/
│   ├── layout.tsx       # Root layout with fonts
│   ├── page.tsx         # Main page
│   └── globals.css      # Global styles & theme
├── components/
│   ├── Header.tsx       # Navigation
│   ├── Hero.tsx         # Hero section
│   ├── About.tsx        # Artist statement
│   ├── Portfolio.tsx    # Gallery
│   ├── Services.tsx     # Commission info
│   ├── Contact.tsx      # Contact section
│   └── Footer.tsx       # Footer
├── public/              # Static assets
├── tailwind.config.ts   # Tailwind configuration
└── package.json
```

## Performance Notes
- All animations use CSS for smooth 60fps performance
- Responsive images ready for optimization
- Lazy loading built into Next.js Image components
- Static site generation for fast load times

## Support
For questions or issues:
- Email: kaitbatts@gmail.com
- Instagram: @magpie.embroidery

---
Built with Next.js 15, React 18, and Tailwind CSS
