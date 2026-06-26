# DiptychEditorial Specification

## Overview
- **Target file:** `src/components/DiptychEditorial.tsx`
- **Screenshot:** `docs/design-references/sec-diptych1.png`
- **Interaction model:** static (hover zoom on images).

## Structure
A full-bleed two-column grid (50/50), edge to edge, no gap (or a 0-2px gap). Each column is a tall **editorial image card** with a serif title and a "Découvrir" link overlaid near the bottom-center, over a subtle dark gradient scrim for legibility.

### Cards (left → right)
1. **Le jardin** — image `public/images/Categories_Le_Jardin_-_04.2026_-_Solar.jpg` — href `/collections/jardin`
2. **Offres combos** — image `public/images/Categories_Offres_Combos_-_06.2026_-_Shapes_Speak.jpg` — href `/collections/offres-combos`

> Build this as a reusable card mapped over an array of `DiptychCard` (`@/types`). The component renders exactly these two cards.

## Computed styles (exact)
- Grid: `grid grid-cols-2` (desktop), each cell tall. Section height ≈ **805px**; each image fills its cell with `object-cover`. Use `next/image` `fill` inside a `relative` cell with a fixed height (e.g. `h-[760px]` desktop) OR `aspect-[varies]`. Match the screenshot proportions (each card is portrait-ish, roughly 720×805).
- Title: `font-display-contrast` (Atacama ExtraCondContrast). font-size **68px**, line-height **74px**, weight 400, letter-spacing **-0.68px**, color **white**. Positioned in the lower portion, horizontally centered within the card (text-align center), with bottom padding ~120px.
- "Découvrir": directly under the title, DM Sans 14px white, thin underline / underline on hover, hover opacity 0.85.
- Scrim: a subtle `bg-gradient-to-t from-black/30 to-transparent` overlay on the lower half so white text is readable.
- Image hover: `group-hover:scale-105 transition-transform duration-700` (image inside an `overflow-hidden` cell).

## Responsive
- **Desktop (≥768px):** two columns side by side, each ~760-805px tall.
- **Mobile (<768px):** stack to a single column (`grid-cols-1`); each card full width, height ~70vh. Title scales down to ~44px / line-height ~48px.

## Foundation API
- `next/image`, `next/link`, `cn` from `@/lib/utils`, `DiptychCard` from `@/types`. Use `font-display-contrast` utility for titles.
