# Sunloop Energy

Production-shaped Next.js App Router marketing site for Sunloop Energy.

## Run locally

```bash
npm install
npm run dev
```

Routes:

- `/` — animated-style flagship home experience
- `/products` — Solar, ESS, EV AC and EV DC product overview
- `/solutions` — residential, commercial, industrial and off-grid segments
- `/ai-portal` — portal feature grid and illustrative dashboard preview
- `/company` — about, mission, vision, values and SDG 7 alignment
- `/contact` — validated contact-form UI and headquarters details

Real contact details are intentionally not fabricated. Add them in `data/content.ts` where marked with `TODO`.

The visuals are self-contained CSS/SVG concepts so real photography and product images can be added later under `public/` without changing the page structure.

## Images

Every picture is listed once in `data/images.ts`; pages refer to it by name (for example `IMAGES.logo`).

1. Put the new file in `public/images` or `public/products`.
2. Update or add its line in `data/images.ts`.
3. Run `npm run images` (also runs automatically before `npm run build`).

This creates compressed copies in `public/optimized`; commit those with your change. Use `<SmartImage src={IMAGES.name} alt="..." />` to show a picture. Originals are never modified.
