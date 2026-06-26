# HeroSoldes Specification

## Overview
- **Target file:** `src/components/HeroSoldes.tsx`
- **Screenshot:** `docs/design-references/sec-hero1.png`
- **Interaction model:** static.

## Structure
Full-bleed section (100vw, edge to edge, no horizontal padding). A single background banner image with the campaign text ("SOLDES" / "Jusqu'à -60%") already baked into the image, plus one "Découvrir" text link overlaid near the bottom-center.

## Image
- `public/images/FR_-_Slider_Soldes_V2.jpg` — natural size 1440×775 (aspect ≈ 1.857:1). The text is part of the image; do NOT add HTML headings.
- Render full width. Height = let the image keep its aspect ratio at full viewport width (use `next/image` with `fill` inside a wrapper whose height ≈ `min(86vh, 56.25vw)` OR simpler: wrapper with `aspect-[1440/775]` and `w-full`, image `object-cover object-center`). The original is ~775px tall at 1440 wide. Use `object-cover`.
- The header overlaps the top of this hero (header is fixed/transparent), so the hero starts at viewport top (y=0). No top margin.

## Overlaid CTA
- A single link "Découvrir" centered horizontally, positioned near the bottom (~bottom 8-10%).
- Style: DM Sans 14px, weight 400, color **white** (`text-white`), with a thin underline OR a 1px bottom border that appears/strengthens on hover. Letter-spacing slight. On hover: opacity 0.8.
- `href="/collections/soldes"`.

## Responsive
- **Desktop:** full-bleed, ~775px tall.
- **Mobile (<768px):** the same image full-bleed. Keep `object-cover`; height ~`min(86vh, ...)`. The "Découvrir" link stays bottom-center. Image may crop slightly on the sides — acceptable.

## Foundation API
- `next/image`, `next/link`. `cn` from `@/lib/utils`.
