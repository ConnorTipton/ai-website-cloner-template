# HeroVideo Specification

## Overview
- **Target file:** `src/components/HeroVideo.tsx`
- **Screenshot:** `docs/design-references/sec-hero2-video.png`
- **Interaction model:** time-driven (autoplay looping video). `"use client"` NOT strictly required (a plain `<video autoPlay loop muted playsInline>` works in a server component), but keep it simple — a server component is fine.

## Structure
Full-bleed section (100vw). A background `<video>` that autoplays, loops, muted, plays inline. The brand line "SHAPES SPEAK" is baked into the video itself — do NOT add it as HTML. One "Découvrir" text link overlaid near bottom-center.

## Video
- Desktop source: `public/videos/hero-desktop.mp4`
- Mobile source: `public/videos/hero-mobile.mp4`
- Attributes: `autoPlay loop muted playsInline` and `preload="metadata"`. Add `poster` optional.
- Use `<video>` with two `<source>` tags using `media`:
  - `<source src="/videos/hero-desktop.mp4" type="video/mp4" media="(min-width: 1024px)" />`
  - `<source src="/videos/hero-mobile.mp4" type="video/mp4" />`
- Video covers the section: `className="absolute inset-0 h-full w-full object-cover"`.
- Section height: same visual height as HeroSoldes — use a wrapper `h-[min(86vh,775px)]` or `aspect-[1440/775]`. Match HeroSoldes height so the two heroes feel consistent (each ~full screen height minus a bit).

## Overlaid CTA
- "Découvrir" link, centered horizontally, near bottom (~bottom 8-10%), DM Sans 14px white, thin underline, hover opacity 0.8. `href="/collections/new"`.

## Responsive
- Desktop and mobile: full-bleed video, `object-cover`. Mobile uses the mobile source automatically via `media`.

## Foundation API
- `next/link`. `cn` from `@/lib/utils`.
