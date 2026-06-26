# NV Gallery — Page Topology (homepage)

Target: https://www.nvgallery.com/ (French Shopify storefront). Clone of the homepage as visible.

## Stack observed
- Shopify storefront. Fonts: **DM Sans** (body, Google), **Atacama ExtraCondensed** + **Atacama ExtraCondContrast** (self-hosted display serifs), Times New Roman (classical serif fallback).
- Smooth scroll: native (no Lenis detected).
- Page background: white. Text: black. Accent: chartreuse `rgb(225,224,159)` (announcement bar), grey panel `rgb(247,247,247)`.

## Section order (top → bottom) and components
1. **SiteHeader** (`SiteHeader.tsx`) — fixed overlay; announcement bar (chartreuse) + transparent nav (white text) over hero → white bg + black text when scrolled (scrollY>80). z-50.
2. **HeroSoldes** (`HeroSoldes.tsx`) — full-bleed SOLDES banner image + "Découvrir". ~775px tall.
3. **HeroVideo** (`HeroVideo.tsx`) — full-bleed autoplay/loop/muted video ("SHAPES SPEAK" baked in) + "Découvrir". ~775px tall.
4. **CategorySlider** (`CategorySlider.tsx`) — Produits/Pièces toggle + horizontal category card carousel. White bg.
5. **BrandStatement** (`BrandStatement.tsx`) — centered Atacama 40px statement + "Découvrir la Marque". White bg.
6. **DiptychEditorial** (`DiptychEditorial.tsx`) — full-bleed 2-up editorial image cards (Le jardin, Offres combos).
7. **IconicsShowcase** (`IconicsShowcase.tsx`) — full-bleed: left editorial (Les iconiques) + right product carousel (10 iconic products) on grey panel.
8. **ServiceColumns** (`ServiceColumns.tsx`) — 3 image+text columns (NV CLUB, BESOIN D'AIDE, NOS ENGAGEMENTS). White bg, padded.
9. **CommunityGallery** (`CommunityGallery.tsx`) — NV COMMUNITY header + horizontal UGC photo carousel. White bg.
10. **SiteFooter** (`SiteFooter.tsx`) — values bar (4) + newsletter + 3 link columns + social + bottom payment/lang bar. White bg.

## Assembly (`src/app/page.tsx`)
- `<SiteHeader />` (fixed, outside flow).
- `<main>` containing sections 2-9 in order, then `<SiteFooter />`.
- No top padding on main — the header is transparent and overlaps HeroSoldes (which starts at y=0). The announcement bar is part of the fixed header.
- Full-bleed sections (heroes, diptychs) span 100vw. Padded sections (category slider, brand, three-up, community, footer) use internal horizontal padding (~28-64px) with a wide max-width.

## Layout tokens
- Container: wide (~1940px max), side padding 64px desktop / 20-28px mobile for padded sections.
- Breakpoints: mobile <768px (stack), desktop ≥768/1024px.
