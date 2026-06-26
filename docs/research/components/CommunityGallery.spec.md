# CommunityGallery Specification (NV Community / Flowbox)

## Overview
- **Target file:** `src/components/CommunityGallery.tsx`
- **Screenshot:** `docs/design-references/sec-flowbox.png`
- **Interaction model:** horizontal scroll / arrow carousel of user photos. `"use client"` (for the arrow scroll).

## Structure
1. **Header row** (flex, space-between, align baseline), horizontal padding ~28px:
   - Left: overline label **NV COMMUNITY** (DM Sans ~12px, weight 700, uppercase, letter-spacing ~0.1em, black) on its own line, then a subtitle below:
     `Nos meubles chez vous ! Inspirez-vous et partagez vos photos sur les réseaux avec le #nvgallery et en taguant @nv.gallery` (DM Sans ~13px, color black/70).
   - Right: prev/next arrow buttons (`ArrowLeftIcon` / `ArrowRightIcon`), small, circular hairline `border border-black/15`, ~36px.
2. **Photo row:** horizontal flex, `overflow-x-auto no-scrollbar`, gap ~12px, side padding ~28px. Each card:
   - a photo (`object-cover`), varying aspect — render each at a fixed height (~300px) with `w-auto`/intrinsic, OR a fixed card width ~260px with `aspect-[3/4]`. Match the screenshot: a mix of portrait and landscape, all roughly same height row.
   - below or overlaid: the Instagram **handle** (small, black/70) and a **"Shop the look"** link (DM Sans ~12px, underlined, black).

### Photos — images in `public/images/community/`
Use 5 cards mapped from `CommunityPost` (`@/types`). Available images: `community-1.webp`, `community-2.webp`, `community-3.webp`, `community-4.webp` (reuse `community-1.webp` for the 5th).
1. `community-1.webp` — @thelodgeworkshop
2. `community-2.webp` — @constammm_inna
3. `community-3.webp` — @mihalavovska
4. `community-4.webp` — @mihalavovska
5. `community-1.webp` — @lenadhori

Each card "Shop the look" → `#`. Handle links → `https://instagram.com/<handle without @>`.

## Layout / spacing
- Section: white background, vertical padding ~40px. Header then a horizontal scrolling photo strip showing ~5 photos at 1440px.
- Arrows scroll the strip by ~1 card width (`scrollBy`).

## Responsive
- **Desktop:** ~5 photos visible.
- **Mobile:** photos ~60vw wide, ~1.5 visible, horizontal scroll; arrows may hide. Subtitle wraps.

## Foundation API
- `next/image`, `next/link`, `cn` from `@/lib/utils`, `CommunityPost` from `@/types`, `ArrowLeftIcon`/`ArrowRightIcon` from `@/components/icons`. `"use client"`, use a `ref` + `scrollBy` for arrows.
