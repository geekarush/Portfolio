# Arush Srivastava — Next.js UI/UX Portfolio

A dark editorial **Next.js (App Router + TypeScript)** portfolio featuring `Newsreader` + `Instrument Sans` typography via `next/font/google`, an asymmetric 12-column work showcase, and full interactive routes for all 4 case studies.

## Project Structure

```text
src/
├── app/
│   ├── globals.css           # Dark editorial design system (#121417, sharp frames, pill controls)
│   ├── layout.tsx            # Root layout, next/font/google fonts, SEO metadata, Header & Footer
│   ├── page.tsx              # Home page (Hero, 4-col metadata bar, WorkGrid, Approach, EmailCta)
│   └── work/
│       ├── page.tsx          # Dedicated /work showcase route
│       └── [slug]/page.tsx   # Dynamic case study routes (/work/medtrack, /work/harvestly, etc.)
├── components/
│   ├── Header.tsx            # Fixed transparent-to-frosted scroll navigation
│   ├── Footer.tsx            # Live Gurugram IST clock + LinkedIn / Resume / Email pills
│   ├── EmailCta.tsx          # Oversized champagne-to-lavender copy-on-click email CTA
│   ├── WorkGrid.tsx          # Filter pills + alternating 8/4 & 4/8 sharp 0px cards
│   ├── ProjectArtboard.tsx   # Miniature UI previews for each case study
│   └── CaseStudySections.tsx # Interactive donuts, walkthroughs, affinity maps & Before/After audits
└── data/
    └── portfolio.ts          # Single typed source of truth for profile & all 4 case studies
```

## Run Locally in Your IDE

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser. Edit `src/data/portfolio.ts` to update any case study copy or metrics, or customize colors/layout in `src/app/globals.css`.

## Production Build & Deployment

```bash
npm run build
npm start
```

Deploy directly to **Vercel** by importing the GitHub repository (zero configuration required).
