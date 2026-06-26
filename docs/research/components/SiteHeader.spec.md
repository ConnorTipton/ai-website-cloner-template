# SiteHeader Specification

## Overview
- **Target file:** `src/components/SiteHeader.tsx`
- **Screenshots:** `docs/design-references/top-strip.png` (transparent over hero), `docs/design-references/header-sticky-strip.png` (scrolled/white)
- **Interaction model:** scroll-driven. `"use client"` component (needs scroll listener).

## Layout
Fixed to top, full width, z-50. Two stacked rows inside:
1. **Announcement bar** (top): height 32px, background `var(--nv-chartreuse)` = `rgb(225,224,159)`, centered text, color black. NOT sticky — it sits at the very top of the page flow and scrolls away. (Simplest: render it as the first row inside a `fixed` header but translate/hide it once scrolled — OR render announcement as a normal-flow element and the nav as `sticky top-0`. Use: a wrapper that is `sticky top-0 z-50`; inside it the announcement bar + nav. On scroll>hero, hide the announcement bar row by setting its height to 0 / translateY. Acceptable to keep it simple: announcement bar always visible at top is fine, but matching the original = announcement scrolls away, nav stays.)
   - Recommended implementation: outer `<header>` not sticky containing announcement bar (normal flow) + an inner nav that is `fixed top-0` only after scroll. Simpler robust version: make the **whole header `fixed top-0`**; track `scrolled` (window.scrollY > 80). When NOT scrolled show announcement bar + transparent nav (white text). When scrolled, hide announcement bar (`hidden`) and give nav `bg-white text-black`.
   - Text: `SOLDES - Jusqu'à -60% - Jusqu'au 21/07` — DM Sans 12px, weight 500, centered, color black. (Use a real hyphen-minus.)

2. **Nav row**: height 56px. Three zones (flex, space-between, items center), horizontal padding ~28px.
   - **Left:** a hamburger icon button (`MenuIcon`) + text "Shop", then links: `Soldes`, `New`, `Collections`, `Inspiration`. Gap ~28px. Links DM Sans 15px weight 500. "Shop" pairs with the MenuIcon (☰ Shop).
   - **Center (absolute-centered):** `LogoWordmark` from `@/components/icons` — render at height ~22px (width auto). It uses currentColor so it inherits the nav text color (white over hero, black when scrolled). Wrap in a link to `/`.
   - **Right:** links `La Marque`, `Nos adresses`, `Espace pro` (DM Sans 15px/500), then icon buttons: `SearchIcon`, `WishlistIcon`, `AccountIcon`, `CartIcon` (each ~20-22px, currentColor). Gap ~20px.

## States & Behaviors
- **Transparent (top, over hero):** nav background transparent; all text + icons + logo are **white** (`text-white`). Announcement bar visible.
- **Scrolled (scrollY > 80):** announcement bar hidden; nav background **white** (`bg-white`); text/icons/logo **black** (`text-black`); add a subtle bottom hairline `border-b border-black/10`. Transition: `transition-colors duration-300`.
- The nav links have no underline by default. On hover, slight opacity change (`hover:opacity-60 transition`).

## Responsive
- **Desktop (≥1024px):** full layout as above.
- **Mobile (<1024px):** hide the left text links (`Soldes/New/Collections/Inspiration`) and right text links (`La Marque/Nos adresses/Espace pro`). Show: hamburger `MenuIcon` (left), centered logo, and on the right just `SearchIcon` + `AccountIcon` + `CartIcon` (drop wishlist if cramped). Announcement bar text stays centered, may shrink to 11px.

## Foundation API
- Icons: `import { MenuIcon, SearchIcon, WishlistIcon, AccountIcon, CartIcon, LogoWordmark } from "@/components/icons"`
- `cn` from `@/lib/utils`
- Use `next/link` for links. Use `"use client"` at top (scroll listener via `useEffect`).

## Notes
- Do NOT build the mega-menu dropdown panels (out of scope) — just the top bar. Links can be `href="#"` or the real paths: Soldes→/collections/soldes, New→/collections/new, Collections→/collections, Inspiration→/pages/inspiration, La Marque→/pages/la-marque, Nos adresses→/pages/nos-adresses, Espace pro→/pages/espace-pro.
