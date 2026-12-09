# Arush Srivastava — UI/UX Portfolio

A clean, zero-dependency HTML/CSS/JS portfolio showcasing Arush Srivastava's end-to-end UI/UX and product design case studies—complete with interactive research visualizations, personas, task flows, heuristic evaluations, and design system specs.

## Structure
- `index.html` — Semantic HTML5 shell, SEO metadata, and navigation
- `styles.css` — Warm editorial design system (`Instrument Serif` + `Plus Jakarta Sans` + `JetBrains Mono`)
- `data.js` — Single source of truth containing profile details and all 4 case studies
- `app.js` — Interactive case study reader, filters, survey visualizations, phone walkthroughs, and Before/After heuristic toggles

## Case Studies Included
1. **MedTrack Case Study** — 5× `90% Yes / 10% No` survey donuts, safety-first counter-insight, Simran & Gaurav personas, 4-quadrant empathy map, AI vs. Manual task flows, annotated hi-fi walkthrough, and exact Figtree + color/grid design system.
2. **Harvestly: Freshness You Can Taste!** — `9 → 5` checkout step reduction comparison, 4 UX objectives, 5-module interactive UI walkthrough, 12 wireframe screens, and Green + Lato branding system.
3. **Pawsitively Perfect** — Play Store competitor audit (`3.9★`, `3.3★`, `3.7★`), all 6 survey ratios (`7/10`, `10/10`, `6/10`, `7/10`, `6/10`, `6/10`), Dr. Anil Khare persona, filterable 4-category affinity map, 4×4 competitive matrix, 4-branch user flows, and Roboto + Brown design system.
4. **Specscart.co.uk Redesign** — 6-section interactive Before vs. After heuristic evaluation (Landing Page, Choose Style carousel, Offers 3-pillar highlight, Videos split card, FAQs `+` → `⌄` pills, and Symmetrical Footer).

## Deploying
Because this is pure static HTML/CSS/JS with no build step:
- **Local preview:** `npx serve .` or `python3 -m http.server 8000`
- **Production hosting:** Drag-and-drop this folder into Netlify, Vercel, Cloudflare Pages, or push directly to GitHub Pages.
