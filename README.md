# Magpie Embroidery - Portfolio Site

A thoughtful, gallery-focused portfolio site for Kait's Magpie Embroidery business. Built with Next.js 15, React 18, and Tailwind CSS with a custom dark, intimate aesthetic.

## 🎨 Design Highlights

- **Aesthetic**: Intimate, gallery-like design with dark themes and vulnerable storytelling
- **Color Palette**: Dark base (#1a1a1a) with gold accents (#d4af37) and soft jewel tones
- **Typography**: Playfair Display for elegant headings, Inter for clean body text
- **Layout**: Magazine editorial vibe, asymmetric gallery-focused design
- **Vibe**: Raw, honest, detailed—like stepping into an artist's studio

## 🚀 Features

- ✨ Next.js 15 with React 18
- 🎭 Fully responsive mobile-first design
- 📸 Portfolio gallery with hover effects and placeholder structure
- 💬 Contact form section with email/Instagram links
- 🎨 Custom Tailwind theme with smooth animations
- ⚡ Static site generation for optimal performance
- 🔗 Ready for custom domain connection

## 📋 Sections

- **Hero**: Artist name + compelling tagline
- **About**: Full artist statement with design context
- **Portfolio**: Gallery grid with 4 sample pieces (ready for real images)
- **Services**: Commission/custom work information with process breakdown
- **Contact**: Email, Instagram, and message form
- **Footer**: Navigation and social links

## 🛠️ Tech Stack

- **Framework**: Next.js 16.1 (app router)
- **Styling**: Tailwind CSS v4 with custom theme
- **Fonts**: Google Fonts (Playfair Display, Inter)
- **Deployment**: Vercel (ready to deploy)
- **Language**: TypeScript

## 💻 Local Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Open http://localhost:3000
```

## 🏗️ Build & Deploy

```bash
# Build for production
npm run build

# Start production server
npm start
```

### Deploy to Vercel

1. **Using Vercel CLI:**
   ```bash
   npm install -g vercel
   vercel
   ```

2. **Using GitHub:**
   ```bash
   git push origin main
   # Then connect repo to Vercel dashboard at vercel.com
   ```

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed instructions.

## 📂 Project Structure

```
magpie-embroidery/
├── app/
│   ├── layout.tsx           # Root layout (fonts, metadata)
│   ├── page.tsx             # Main page (all sections)
│   └── globals.css          # Global styles & CSS variables
├── components/
│   ├── Header.tsx           # Navigation header
│   ├── Hero.tsx             # Hero section
│   ├── About.tsx            # Artist statement
│   ├── Portfolio.tsx        # Gallery grid
│   ├── Services.tsx         # Commission info & process
│   ├── Contact.tsx          # Contact section
│   └── Footer.tsx           # Footer navigation
├── public/                  # Static assets
├── tailwind.config.ts       # Tailwind customization
├── next.config.ts           # Next.js config
├── vercel.json              # Vercel deployment config
└── package.json
```

## 🎨 Customization

### Update Colors
Edit `app/globals.css` CSS variables:
```css
--accent-gold: #d4af37;
--accent-jewel-teal: #2a4d4d;
--accent-jewel-purple: #3d2645;
```

### Add Real Images
Replace placeholders in `components/Portfolio.tsx`:
```tsx
import Image from "next/image";
import piece1 from "@/public/embroidery-1.jpg";

<Image src={piece1} alt="Title" fill className="object-cover" />
```

### Update Content
- **Hero**: `components/Hero.tsx` (line 15-18)
- **About**: `components/About.tsx` (artist statement)
- **Services**: `components/Services.tsx`
- **Contact**: `components/Contact.tsx` and `components/Footer.tsx`

## 📋 Artist Information

**Artist**: Kait (Magpie Embroidery)  
**Email**: kaitbatts@gmail.com  
**Instagram**: [@magpie.embroidery](https://instagram.com/magpie.embroidery)

### Artist Statement
*"My work as Magpie Embroidery weaves a rich tapestry of femininity, humor, and cultural humility into fiber arts... [full statement in About section]"*

## 🚀 Next Steps

1. ✅ Customize colors and fonts in tailwind.config.ts
2. 📸 Add real embroidery images to `/public`
3. 📝 Update portfolio pieces in `components/Portfolio.tsx`
4. 🔗 Connect custom domain at Vercel dashboard
5. 📧 Set up form submission (optional, see DEPLOYMENT.md)
6. 🚀 Deploy to production

## 📱 Responsive Design

- **Mobile**: Stacked layout, large touch targets, optimized navigation
- **Tablet**: Adjusted spacing, 2-column gallery
- **Desktop**: Full experience with hover effects, asymmetric layouts

## ⚡ Performance

- **Static Generation**: All pages pre-rendered for instant loading
- **Image Optimization**: Next.js Image component for responsive images
- **CSS Animations**: GPU-accelerated for smooth 60fps
- **Lighthouse Score**: Optimized for Core Web Vitals

## 🔧 Development

### Available Scripts

```bash
npm run dev      # Start dev server
npm run build    # Create production build
npm start        # Start production server
npm run lint     # Run ESLint
```

### Environment Variables (Optional)

Create `.env.local`:
```
NEXT_PUBLIC_SITE_URL=https://magpieembroidery.com
```

## 📄 License

This site is the creative property of Magpie Embroidery. All embroidery artwork and photography are copyrighted.

---

**Built with ❤️ for Magpie Embroidery**

Questions? Contact: kaitbatts@gmail.com
