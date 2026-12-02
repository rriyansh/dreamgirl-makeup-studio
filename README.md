# DreamGirl Makeup Studio — Luxury Bridal & Beauty Website

A complete, ultra-premium luxury beauty and bridal makeup studio website for DreamGirl Makeup Studio, Mathura, Uttar Pradesh, India. Built with Next.js 14, TypeScript, Tailwind CSS, GSAP, and Framer Motion.

## ✨ Features

- **12 Complete Sections**: Hero, Services, Popular Services, Bridal Experiences, Hair Care, Skin & Beauty, Nail Art, Gallery, Studio, Testimonials, Booking, Contact
- **Luxury Design System**: Premium colour palette (blush, ivory, champagne, rose, charcoal), DM Sans + Plus Jakarta Sans typography, 1240px max container
- **Advanced Animations**: GSAP ScrollTrigger for scroll-based animations, Framer Motion for component transitions, CSS for hover effects
- **Responsive Excellence**: Breakpoints at 360, 480, 640, 768, 1024, 1280, 1440px; mobile-first with touch-friendly carousels
- **Accessibility First**: WCAG AA compliant, semantic HTML, keyboard navigation, focus management, reduced motion support
- **SEO Optimised**: Complete metadata, Open Graph, structured data (LocalBusiness), sitemap, robots.txt
- **Performance**: Next.js Image optimization, lazy loading, modern formats (AVIF/WebP), code splitting
- **Production Ready**: TypeScript strict mode, ESLint, error boundaries, toast notifications, form validation

## 🛠 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS 3.4
- **Animations**: GSAP 3.12 + ScrollTrigger, Framer Motion 11
- **Forms**: React Hook Form 7 + Zod validation
- **Icons**: Lucide React
- **Utilities**: clsx, tailwind-merge

## 📦 Installation

```bash
# Clone the repository
cd dreamgirl-makeup-studio

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Type checking
npm run type-check

# Linting
npm run lint
```

## 🔧 Configuration

### Environment Variables

Create a `.env.local` file in the root directory:

```env
# Site URL (update for production)
NEXT_PUBLIC_SITE_URL=https://dreamgirlmakeupstudio.com

# Business Information (update with verified details)
NEXT_PUBLIC_STUDIO_NAME=DreamGirl Makeup Studio
NEXT_PUBLIC_STUDIO_PHONE=+91 XXXXX XXXXX
NEXT_PUBLIC_STUDIO_WHATSAPP=+91 XXXXX XXXXX
NEXT_PUBLIC_STUDIO_EMAIL=hello@dreamgirlmakeupstudio.com
NEXT_PUBLIC_STUDIO_ADDRESS="[Studio Address Line 1], Mathura, Uttar Pradesh [PIN CODE], India"
NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL=https://www.google.com/maps/embed?pb=...

# Social Media (update with verified URLs)
NEXT_PUBLIC_INSTAGRAM_URL=https://instagram.com/dreamgirlmakeupstudio
NEXT_PUBLIC_FACEBOOK_URL=https://facebook.com/dreamgirlmakeupstudio
NEXT_PUBLIC_YOUTUBE_URL=https://youtube.com/@dreamgirlmakeupstudio

# Analytics (optional)
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

### Placeholder Images

The project uses placeholder image paths. Replace these with actual studio photographs:

```
public/images/
├── hero/
│   └── bridal-hero.jpg
├── services/
│   ├── bridal-makeup.jpg
│   ├── engagement-makeup.jpg
│   ├── reception-makeup.jpg
│   ├── party-makeup.jpg
│   ├── hair-styling.jpg
│   ├── hair-spa.jpg
│   ├── skin-rituals.jpg
│   ├── pre-bridal.jpg
│   ├── nail-extensions.jpg
│   └── nail-art.jpg
├── popular/
│   ├── bridal-hd.jpg
│   ├── bridal-airbrush.jpg
│   ├── engagement-glam.jpg
│   ├── reception-bold.jpg
│   ├── bridal-hair-updo.jpg
│   ├── keratin.jpg
│   ├── hydrating-facial.jpg
│   └── bridal-nails.jpg
├── bridal/
│   ├── natural-bridal.jpg
│   ├── hd-bridal.jpg
│   ├── airbrush-bridal.jpg
│   ├── engagement-reception.jpg
│   ├── bridal-hair.jpg
│   └── saree-draping.jpg
├── hair/
│   ├── hair-spa.jpg
│   ├── keratin.jpg
│   ├── smoothening.jpg
│   ├── balayage.jpg
│   ├── styling.jpg
│   └── care-rituals.jpg
├── skin/
│   ├── hydrating-facial.jpg
│   ├── custom-facial.jpg
│   ├── pre-bridal.jpg
│   ├── waxing.jpg
│   ├── brightening.jpg
│   └── anti-aging.jpg
├── nails/
│   ├── gel-extensions.jpg
│   ├── acrylic-extensions.jpg
│   ├── polygel.jpg
│   ├── bridal-nail-art.jpg
│   ├── gel-polish.jpg
│   └── nail-art.jpg
├── gallery/
│   ├── bridal-1.jpg
│   ├── bridal-2.jpg
│   ├── bridal-3.jpg
│   ├── engagement-1.jpg
│   ├── engagement-2.jpg
│   ├── reception-1.jpg
│   ├── reception-2.jpg
│   ├── party-1.jpg
│   ├── hair-1.jpg
│   ├── hair-2.jpg
│   ├── hair-3.jpg
│   ├── skin-1.jpg
│   ├── nails-1.jpg
│   ├── nails-2.jpg
│   ├── transformation-1.jpg
│   └── transformation-2.jpg
├── studio/
│   ├── reception.jpg
│   ├── makeup-station.jpg
│   ├── hair-station.jpg
│   ├── skin-room.jpg
│   ├── nail-bar.jpg
│   └── waiting-area.jpg
└── og-default.jpg
```

**Image Specifications:**
- Hero: 1920×1080 (16:9)
- Service cards: 600×750 (4:5)
- Gallery: 800×1000 (4:5)
- Studio: 800×600 (4:3)
- OG Image: 1200×630 (1.91:1)
- Format: JPG/WebP, optimised for web
- Blur placeholders: Generate 20×20 base64 data URLs

### Business Information Updates

Update the following files with verified information:

1. **Contact details**: `src/components/sections/Contact.tsx`
2. **Booking form WhatsApp**: `src/components/sections/Booking.tsx`
3. **Footer contact**: `src/components/layout/Footer.tsx`
4. **Structured data**: `src/app/layout.tsx`
5. **Service pricing**: `src/components/sections/PopularServices.tsx`, `HairCareStudio.tsx`, `SkinBeautyRituals.tsx`, `NailArtExtensions.tsx`

### Colours & Typography

Customise the design system in `tailwind.config.ts`:
- Colour palette: `colors` section
- Font families: `fontFamily` section
- Spacing, breakpoints, container widths

## 📱 Responsive Breakpoints

| Breakpoint | Size | Use Case |
|------------|------|----------|
| `xs` | 360px | Small phones |
| `sm` | 480px | Large phones |
| `md` | 640px | Small tablets |
| `lg` | 768px | Tablets |
| `xl` | 1024px | Laptops |
| `2xl` | 1280px | Desktops |
| `3xl` | 1440px | Large desktops |
| `4xl` | 1920px | Ultra-wide |

## ♿ Accessibility Checklist

- [ ] Semantic HTML5 elements
- [ ] ARIA labels and roles
- [ ] Focus visible states
- [ ] Keyboard navigation
- [ ] Colour contrast (WCAG AA)
- [ ] Reduced motion support
- [ ] Alt text for all images
- [ ] Form validation messages
- [ ] Skip to main content link
- [ ] Language declaration

## 🚀 Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

### Docker

```dockerfile
# Dockerfile
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY --from=builder /app/public ./public
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
EXPOSE 3000
CMD ["node", "server.js"]
```

Add to `next.config.js`:
```js
output: 'standalone',
```

### Static Export (if no server features needed)

```js
// next.config.js
output: 'export',
images: { unoptimized: true },
```

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Home page composition
│   ├── sitemap.ts          # Dynamic sitemap
│   ├── robots.ts           # Robots.txt
│   ├── privacy/
│   │   └── page.tsx        # Privacy policy
│   └── terms/
│       └── page.tsx        # Terms of service
├── components/
│   ├── ui/                 # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Card.tsx
│   │   └── Modal.tsx
│   ├── layout/
│   │   ├── Header.tsx
│   │   └── Footer.tsx
│   └── sections/           # Page sections
│       ├── Hero.tsx
│       ├── Services.tsx
│       ├── PopularServices.tsx
│       ├── BridalExperiences.tsx
│       ├── HairCareStudio.tsx
│       ├── SkinBeautyRituals.tsx
│       ├── NailArtExtensions.tsx
│       ├── Gallery.tsx
│       ├── Studio.tsx
│       ├── Testimonials.tsx
│       ├── Booking.tsx
│       └── Contact.tsx
├── hooks/
│   ├── useScroll.ts
│   └── useAnimation.ts
├── lib/
│   ├── utils.ts
│   └── animations.ts
├── styles/
│   └── globals.css
└── types/
    └── index.ts
```

## 🔍 SEO Checklist

- [ ] Unique page titles & descriptions
- [ ] Open Graph tags
- [ ] Twitter Card tags
- [ ] Structured data (LocalBusiness, Service, FAQ)
- [ ] Sitemap.xml
- [ ] Robots.txt
- [ ] Canonical URLs
- [ ] Image alt texts
- [ ] Semantic heading hierarchy
- [ ] Fast Core Web Vitals

## 🎨 Customisation Guide

### Adding a New Service

1. Add service data to appropriate section file
2. Add images to `public/images/`
3. Update service options in `Booking.tsx`
4. Add structured data if needed

### Modifying Animations

- GSAP animations: `src/lib/animations.ts` and section files
- Framer Motion: Component files
- CSS transitions: `src/styles/globals.css`

### Changing Colour Scheme

Edit `tailwind.config.ts` → `theme.extend.colors`

## 📄 License

Proprietary — DreamGirl Makeup Studio. All rights reserved.

## 🤝 Support

For technical support or customisation requests, contact the development team.

---

**Built with ❤️ for DreamGirl Makeup Studio, Mathura**