# IconicsShowcase Specification (Diptych 2)

## Overview
- **Target file:** `src/components/IconicsShowcase.tsx`
- **Screenshot:** `docs/design-references/sec-diptych2.png`
- **Interaction model:** click-driven product carousel (arrows) on the right; static editorial image on the left. `"use client"`.

## Structure
Full-bleed two-column grid (50/50), edge to edge, ≈ **805px** tall.
- **Left cell:** an editorial image card identical in style to DiptychEditorial:
  - image `public/images/Categories_Les_Iconiques_-_06.2026_-_Shapes_Speak.jpg`
  - title **Les iconiques** (`font-display-contrast`, 68px / 74px, weight 400, letter-spacing -0.68px, white, centered lower third), "Découvrir" link below (`/collections/les-iconiques`), subtle bottom gradient scrim.
- **Right cell:** a **product carousel** on a light-grey panel background `var(--nv-panel)` = `rgb(247,247,247)`. Shows ONE product at a time:
  - Centered product image (`object-contain`, ~240px wide, tall portrait), 
  - small **color swatch dots** column to the left of the image (3 small round dots, use the provided hex swatches),
  - product **name** (DM Sans, ~15px, weight 600/700, black) and **description** (DM Sans ~13px, color `black/60`) at the bottom-left,
  - **prev/next arrows** (`ArrowLeftIcon` / `ArrowRightIcon` from `@/components/icons`) at the bottom-right or vertically centered on the panel edges. Clicking advances the active product with a fade/slide.
  - A small overline label like "Les iconiques" may appear; optional.

## Products (in order) — images in `public/images/`
Use the `IconicProduct` type (`@/types`). Provide `swatches` as small hex arrays (approximate the product colors).
1. **Blake** — "Canapé 3 places, Beige Tiramisu Bouclé, L222,5" — `PICTURES1_6eef2af3-16d1-4352-8bde-0f106771867f.jpg` — swatches ["#cdbфa0"→ use "#cbb89c", "#e9e7e2", "#3f5d45"]
2. **Temba** — "Table basse, Bois de Frêne Teinte Noyer, L120" — `Q5_2.jpg` — swatches ["#6b4a2f", "#262220"]
3. **Arty** — "Fauteuil, Tweed jaune miami & métal noir" — `2_e36475d1-493f-4f8d-b4c1-016930e40e19.jpg` — swatches ["#d8b24a", "#2b2b2b"]
4. **Maddalena** — "Canapé de jardin 3 places, Vert prairie & métal beige, L216" — `PICTURES1_8b3a6baa-fd2b-4e51-a995-f6e006362759.jpg` — swatches ["#5d6b4a", "#cfc6b3"]
5. **Waffle** — "Fauteuil modulable accoudoir interchangeable, Camel crêpé" — `PICTURES2_c40eb5bd-89c9-4486-8422-b444ee5c6f64.jpg` — swatches ["#b07d4f", "#e3d9c6"]
6. **Powers** — "Lampadaire, Chromé, finition miroir, H152" — `WHITE2_8fdf5e1f-5853-4765-a978-7b9017d908e0.jpg` — swatches ["#c8c8cc"]
7. **Amberta** — "Chaise, Marron intense & métal chromé" — `PICTURES1_bd243926-95d5-47e4-bce1-8dc011de334f.jpg` — swatches ["#5a3b2c", "#c8c8cc"]
8. **Stripes** — "Bureau, Bois noyer, L160" — `3_0883a205-b227-43d0-8e4c-8dd480ee6709.jpg` — swatches ["#6b4a2f"]
9. **Valeria** — "Chaise de bureau, Tweed moucheté marron & métal doré" — `thumbnail_a2240f0b-1c6a-4834-8afe-b31a784cefc4.jpg` — swatches ["#6e5642", "#c9a96a"]
10. **Lithos** — "Ensemble 2 tables gigognes, Blanc effet ciment" — `PICTURES2_1f0d6959-a4a9-4570-9c71-0bf85eb4f9be.jpg` — swatches ["#e8e6e1"]

> Fix the typo'd swatch hex if any; just use valid 6-digit hex colors approximating the description.

## Carousel behavior
- `useState` index 0..9. Arrows decrement/increment with wrap-around. Active product fades in (`transition-opacity duration-300`). Optionally show a small index indicator (e.g. "01 / 10").
- The swatch dots are decorative (not interactive needed); render the active product's swatches.

## Responsive
- **Desktop (≥768px):** two columns side by side, ~805px tall.
- **Mobile (<768px):** stack — editorial image on top (~60vh), product carousel panel below (~70vh). Title scales to ~44px.

## Foundation API
- `next/image`, `next/link`, `cn` from `@/lib/utils`, `IconicProduct`/`DiptychCard` types from `@/types`, `ArrowLeftIcon`/`ArrowRightIcon` from `@/components/icons`. `"use client"`. Use `bg-nv-panel` and `font-display-contrast`.
