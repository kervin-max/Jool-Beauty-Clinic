# JOÓR Beauty Lounge Iloilo — Frontend

Responsive React + Vite frontend using the supplied JOÓR brand references and knowledge base.

## Run locally

```bash
npm install
npm run dev
```

Vite usually serves the site at `http://localhost:5173`.

## Production build

```bash
npm run build
npm run preview
```

## Included

- JOÓR navy, champagne-gold and warm-ivory palette
- Alternating navy, cream and champagne section backgrounds
- Treatment menu with category filters and live search
- Service prices and descriptions based on the supplied knowledge base
- Promo cards, holiday closure notice, CO₂ Fractional Laser benefits and Chemical Peel / CO₂ comparison posters
- FAQ and contact details, with call and Facebook links
- Frontend only; no backend, database or online booking workflow

## Image replacement guide

Replace the corresponding file inside `public/images/` while keeping the filename and extension:

| File | Website location |
|---|---|
| `chemical-peel.webp` | Homepage hero |
| `december-promo.webp` | December limited-time promo card |
| `ultimate-underarm-combo.webp` | Ultimate Underarm Combo promo card |
| `smooth-glow-underarm.webp` | Smooth & Glow Underarm promo card |
| `co2-fractional-laser-benefits.webp` | CO₂ Fractional Laser section |
| `chemical-peel-vs-co2-comparison.webp` | Side-by-side comparison section |
| `holiday-closure.webp` | Holiday closure announcement |

The Pico Bright Face Package card intentionally uses a styled image placeholder because no matching promotional image was supplied. Replace the placeholder in `src/main.jsx` when a suitable image is available.

`dermapen-microneedling.webp` is retained in the image folder but is not displayed as a current promotion because its poster says “November Exclusive”.

## Content notes

- The November Dermapen 2 + 1 offer is treated as ended.
- Underarm package promos have no end date shown in the supplied knowledge base; availability should be confirmed.
- Opening hours, walk-in policy, payment methods, cancellation rules and session durations were not supplied and are not invented.
- Treatment suitability should be assessed by a trained practitioner.
