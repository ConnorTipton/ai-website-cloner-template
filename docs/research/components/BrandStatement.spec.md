# BrandStatement Specification

## Overview
- **Target file:** `src/components/BrandStatement.tsx`
- **Screenshot:** `docs/design-references/sec-brand.png`
- **Interaction model:** static.

## Structure
A centered text block on a white background.
- **Statement** (verbatim, one paragraph):
  `NV GALLERY crée des pièces uniques, inspirées de la mode et de l'architecture, où lignes, matières et détails s'unissent pour exprimer toute leur personnalité.`
- **Below it:** a small link `Découvrir la Marque` → `/pages/la-marque`.

## Computed styles (exact)
- Statement: `font-display` (Atacama ExtraCondensed). font-size **40px**, line-height **52px**, font-weight 400, letter-spacing **-0.4px**, color black, text-align center. Max-width ≈ **980px**, centered (`mx-auto`).
  - Use the `.font-display` utility class. On mobile reduce to ~28px / line-height ~36px.
- "Découvrir la Marque": DM Sans, ~12-13px, weight 500, black, centered, margin-top ~24px. Slight letter-spacing, may be uppercase-ish small caps — render as written (Title case). Thin underline or underline-on-hover. hover opacity 0.7.

## Layout / spacing
- Section vertical padding ~64px top / ~56px bottom (section height ≈ 274px). White background. Horizontal padding ~24px so text doesn't touch edges on small screens.

## Responsive
- Desktop: 40px statement, max-width 980px.
- Mobile: statement ~28px/36px, full width with side padding.

## Foundation API
- `next/link`, `cn` from `@/lib/utils`. Use the `font-display` utility class for the serif statement.
