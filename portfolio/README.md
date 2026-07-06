# Abdullahi Ibrahim Ahmed — Personal Portfolio

A premium, dark-navy-and-gold personal portfolio built with **Next.js 15**, **React 19**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**. Designed with an Apple / Stripe / Vercel / Linear level of polish: glassmorphism cards, gold gradient accents, animated backgrounds, and a signature scroll-animated "Journey" route timeline.

## Tech Stack

- **Next.js 15** (App Router)
- **React 19** + **TypeScript**
- **Tailwind CSS 3** (custom navy/gold design tokens)
- **Framer Motion** (scroll reveals, micro-interactions, the animated journey path)
- **Lucide React** (icons)
- Fully responsive, accessible (visible focus states, `prefers-reduced-motion` support), and SEO-optimized (metadata, JSON-LD, sitemap, robots.txt)

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Run the dev server
npm run dev

# 3. Open http://localhost:3000
```

## Project Structure

```
src/
  app/
    layout.tsx        # Root layout — fonts, metadata, JSON-LD
    page.tsx           # Assembles all sections
    globals.css        # Design tokens, glass utilities, accessibility rules
    robots.ts           # SEO: robots.txt
    sitemap.ts           # SEO: sitemap.xml
  components/
    ui/                 # Reusable primitives: Button, Badge, GlassCard,
                         # SectionHeading, AnimatedBackground
    sections/            # Page sections: Navbar, Hero, About, Education,
                         # Skills, Research, Journey, Vision, Contact, Footer
  lib/
    data.ts              # All personal content in one place — edit this
                         # file to update copy without touching components
    utils.ts             # cn() className helper
public/
  CV-PLACEHOLDER-README.txt  # replace with your real CV PDF (see below)
```

## Customizing Content

All personal information — name, bio, education, skills, research interests,
journey steps, vision statement, and contact details — lives in a single file:

```
src/lib/data.ts
```

Edit the values there and every section updates automatically.

## Adding Your Profile Photo

The hero section currently ships with an elegant placeholder (a monogram/icon
inside a glowing gold ring). To use a real photo:

1. Add your image to `public/`, e.g. `public/profile.jpg`.
2. In `src/components/sections/Hero.tsx`, replace the placeholder `<div>`
   inside the "Image placeholder" comment with a Next.js `<Image />`
   component pointing at `/profile.jpg`.

## Adding Your CV

Replace `public/CV-PLACEHOLDER-README.txt` with your real CV, named exactly:

```
public/Abdullahi-Ibrahim-Ahmed-CV.pdf
```

The "Download CV" button in the hero already links to this path.

## Deploying to Vercel

1. Push this project to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Vercel auto-detects Next.js — no configuration needed. Click **Deploy**.
4. Update `siteUrl` in `src/app/layout.tsx`, `robots.ts`, and `sitemap.ts`
   to your real production domain once you have one.

## Accessibility & Performance Notes

- All interactive elements have visible keyboard focus states.
- Animations respect `prefers-reduced-motion`.
- Semantic HTML landmarks (`header`, `main`, `footer`, `nav`) are used throughout.
- Images use `next/image`-ready patterns; icons are inline SVG via `lucide-react`.
- Metadata, Open Graph tags, Twitter cards, JSON-LD structured data,
  `sitemap.xml`, and `robots.txt` are all pre-configured.

## Scripts

```bash
npm run dev      # Start local dev server
npm run build    # Production build
npm run start    # Start production server
npm run lint     # Run ESLint
```
