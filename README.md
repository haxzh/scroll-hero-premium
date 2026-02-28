# Premium Scroll Hero (Next.js + GSAP + Lenis)

A production-ready, scroll-driven cinematic hero section inspired by premium product landing pages.

## Stack

- Next.js (App Router)
- React 19
- Tailwind CSS
- GSAP + ScrollTrigger
- Lenis smooth scrolling

## Project Structure

```text
premium-scroll-hero/
  app/
    globals.css
    layout.tsx
    page.tsx
  components/
    hero/
      PremiumHero.tsx
      StatsStrip.tsx
    providers/
      SmoothScrollProvider.tsx
  lib/
    gsap.ts
  .gitignore
  next.config.ts
  package.json
  postcss.config.js
  tailwind.config.ts
  tsconfig.json
```

## Key Motion Features

- 100vh hero with cinematic dark gradient environment
- Staggered letter reveal (`WELCOME ITZFIZZ`) using `power4.out`
- Animated stats cards with fade-up + counter tween
- Scroll-scrubbed hero object transform (translate, scale, rotate)
- Scroll pinning on desktop for premium product-reveal pacing
- Headline fade/translate while scrolling
- Parallax depth layers for atmospheric motion
- Transform-only animation for 60fps-friendly rendering
- GSAP context cleanup to avoid memory leaks
- Lenis + ScrollTrigger sync for ultra smooth scrolling

## Local Development

1. Install dependencies:

```bash
npm install
```

2. Start the dev server:

```bash
npm run dev
```

3. Open:

```text
http://localhost:3000
```

## Production Build

```bash
npm run build
npm run start
```

## Deploy to Vercel

1. Push this project to GitHub.
2. Import the repository in Vercel.
3. Keep default build settings (`next build`).
4. Deploy.

## Deploy to GitHub Pages

GitHub Pages does not natively run a Next.js server.

Use static export:

1. Update `next.config.ts`:

```ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export"
};

export default nextConfig;
```

2. Build static files:

```bash
npm run build
```

3. Publish the generated `out/` directory via GitHub Pages workflow.

For best compatibility and zero-config hosting, Vercel is recommended.
