# ServiceColumns Specification (Three-up)

## Overview
- **Target file:** `src/components/ServiceColumns.tsx`
- **Screenshot:** `docs/design-references/sec-threeup.png`
- **Interaction model:** static.

## Structure
Three equal columns (`grid grid-cols-3`, gap 24px) on a white background, with horizontal padding ~64px (desktop). Each column:
- a **landscape image** on top (`aspect-[4/3]` ish, `object-cover`, full column width),
- a **title** below (uppercase, small, bold),
- a **body paragraph**.
- The whole column may be a link.

### Columns (left → right) — images in `public/images/`
1. **THE NV CLUB POUR LES PROS** — image `Adobe_Express_-_file.jpg` — href `/pages/espace-pro`
   body: `Plus qu'un service, c'est un partenaire discret dont l'accompagnement sur mesure et les avantages exclusifs se font un plaisir de tout faire pour sublimer vos projets.`
2. **BESOIN D'AIDE ?** — image `5_-_2000x2000_1_1_Besoin_d_aide_d546b209-2045-452c-bd1a-fc7d6a88077c.jpg` — href `/pages/contact-sav`
   body: `On vous écoute. Notre service client réactif est là pour vous accompagner dans votre aménagement et répondre à toutes vos questions. Remplissez simplement le formulaire et nous reviendrons vers vous rapidement.`
3. **NOS ENGAGEMENTS** — image `three-up-2.png` — href `/pages/nos-engagements`
   body: `Depuis nos débuts, nous œuvrons pour une création responsable, où production matérielle et conscience s'unissent afin de réduire notre impact.`

> Map over an array of `ThreeUpItem` (`@/types`).

## Computed styles
- Title: DM Sans, ~13px, weight 700, **uppercase**, letter-spacing ~0.04em, black, margin-top ~16px.
- Body: DM Sans, ~13px, line-height ~20px, color `black/70`, margin-top ~8px, max-width per column.
- Image: full column width, `object-cover`, rounded none. Slight hover zoom optional.
- Section vertical padding ~48px top / ~48px bottom.

## Responsive
- **Desktop (≥768px):** 3 columns.
- **Mobile (<768px):** stack to 1 column (`grid-cols-1`), gap ~32px; images full width. Side padding ~20px.

## Foundation API
- `next/image`, `next/link`, `cn` from `@/lib/utils`, `ThreeUpItem` from `@/types`.
