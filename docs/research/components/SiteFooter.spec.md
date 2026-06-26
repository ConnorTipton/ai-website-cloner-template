# SiteFooter Specification

## Overview
- **Target file:** `src/components/SiteFooter.tsx`
- **Screenshot:** `docs/design-references/sec-footer.png`
- **Interaction model:** static (newsletter input + hover states).

## Structure (top → bottom), white background, horizontal padding ~28px desktop
### 1. Values bar (4 columns, grid grid-cols-4, with hairline `border-y border-black/10`, vertical padding ~28px)
Each: a small icon (left) + a stacked title/subtitle (DM Sans). Icons from `@/components/icons`: `Value0Icon`, `Value1Icon`, `Value2Icon`, `Value3Icon` (~22px, black).
1. `Value0Icon` — **Livraison rapide** / `En 5 à 8 jours ouvrables*`
2. `Value1Icon` — **Service client** / `Vous contacter facilement`
3. `Value2Icon` — **Paiement sécurisé** / `Vos paiements sont 100% sécurisés`
4. `Value3Icon` — **Retour facile** / `Vous pouvez changer d'avis`
- Title: DM Sans ~14px weight 600 black. Subtitle: ~12px black/55.

### 2. Main footer grid (≈ `grid grid-cols-[1.4fr_1fr_1fr_1fr]` desktop, gap ~40px, vertical padding ~48px)
- **Column A — Newsletter:**
  - Heading `Newsletter` (DM Sans ~14px weight 700).
  - Text: `Inscrivez-vous à notre newsletter pour rester informé·e des dernières tendances en matière de design et accéder en avant-première à nos nouveautés et remises.` (~13px black/70).
  - An email input (placeholder `Email`) with an inline/below black **S'abonner** button (`bg-black text-white`, ~13px, padding ~12px 24px, no radius). The input has a thin bottom border or full hairline border.
  - Fine print below (~11px black/45): `En vous inscrivant, vous acceptez notre politique de confidentialité.`
- **Column B — NV Gallery** (heading `NV Gallery`, list of links, ~13px black/70, gap ~10px, hover black):
  - Notre histoire → /pages/la-marque
  - Engagements → /pages/nos-engagements
  - Nos boutiques → /pages/nos-adresses
  - RDV NV DESIGN → /pages/rdv-nv-design
  - The Magazine → /blogs/magazine
  - NV Stories → /blogs/nv-stories
  - Plan du site → /pages/html-sitemap
  - Accessibilité : audit en cours → #
- **Column C — Besoin d'aide ?** (heading):
  - Aide & Contact → /pages/aide-contact
  - Mon compte → #
  - Suivre ma commande → #
  - Livraison et retour → /pages/aide-contact
  - CGV & informations légales → /pages/conditions-generales-de-ventes
  - Politique de confidentialité → /pages/politique-de-protection-des-donnees-personnelles
- **Column D — Suivez-nous** (heading): a row of social icon links: `InstagramIcon`, `FacebookIcon`, `PinterestIcon`, `LinkedinIcon` (~20px, black, hover opacity 0.6), each linking to the platform.

> Build the link columns from `FooterColumn[]` (`@/types`).

### 3. Bottom bar (flex, space-between, `border-t border-black/10`, vertical padding ~20px)
- Left: the `LogoWordmark` (~`h-4`, black) OR text "NV GALLERY".
- Center/right: a row of payment method labels/badges — render simple bordered pills with text: `VISA`, `Mastercard`, `AMEX`, `Alma`, `Apple Pay` (small, `border border-black/10 rounded px-1.5 py-0.5 text-[10px]`). 
- Far right: a small selector chip `France / EUR €` (text ~12px with a small globe-like look; plain text is fine).

## Responsive
- **Desktop (≥768px):** values bar 4 cols; main grid 4 cols.
- **Mobile (<768px):** values bar 2 cols (`grid-cols-2`); main footer stacks to 1 column (newsletter, then each link column). Bottom bar stacks. Side padding ~20px.

## Foundation API
- `next/link`, `cn` from `@/lib/utils`, `FooterColumn` from `@/types`, icons `Value0Icon..Value3Icon`, `InstagramIcon`, `FacebookIcon`, `PinterestIcon`, `LinkedinIcon`, `LogoWordmark` from `@/components/icons`.
