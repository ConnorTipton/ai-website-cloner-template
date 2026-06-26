# CategorySlider Specification

## Overview
- **Target file:** `src/components/CategorySlider.tsx`
- **Screenshots:** `docs/design-references/sec-minislider.png` (Produits, default), `docs/design-references/sec-minislider-pieces.png` (Pièces)
- **Interaction model:** click-driven tabs (toggle "Produits" / "Pièces") + a horizontally-scrollable card row. `"use client"`.

## Structure
1. **Toggle pills (centered, above the row):** a small pill group with two options: `Produits` (active by default) and `Pièces`. Active pill has a subtle light-grey filled background (`bg-black/[0.05]` rounded-full) with black text; inactive is plain text grey (`text-black/50`). Small: DM Sans ~13px, padding ~6px 14px, the group sits in a rounded-full container with a hairline border `border-black/10`. Center the group horizontally. Gap small.
2. **Card row:** a horizontal flex row, `overflow-x-auto`, `no-scrollbar`, gap ~16px, full-width with side padding ~28px. Each card ≈ 199px wide.
   - Card = vertical stack: a **square image** (`aspect-square`, ~180-199px, `object-cover`, slight rounded `rounded-md` or none) then a **label** below it (centered, DM Sans ~13px, weight 500, black, margin-top 8px).
   - Whole card is a link to the collection.
   - On hover: image slight zoom (`scale-[1.03] transition`) or opacity — keep subtle.

## States (per tab)
Switching tabs swaps the card set with a quick fade (`transition-opacity`). Default tab = **Produits**.

### Produits (default) — images in `public/images/`
1. Fauteuils — `600x600_Aurore.jpg` — /collections/fauteuils
2. Tables — `table.jpg` — /collections/tables
3. Décoration — `600x600_Cowara.jpg` — /collections/decoration
4. Canapés — `600x600_Elea.jpg` — /collections/canapes
5. Chaises — `600x600_Orea.jpg` — /collections/chaises
6. Meubles — `etagere.jpg` — /collections/meubles
7. Luminaires — `600x600_Powers.jpg` — /collections/luminaires
8. Jardin — `outdoor.jpg` — /collections/jardin
9. Salle de bain — `sdb.jpg` — /collections/salle-de-bain
10. Kids — `kids.jpg` — /collections/kids
11. Literie — `lit.jpg` — /collections/literie

### Pièces — images in `public/images/`
1. Salon — `600x600_Salon.jpg` — /collections/salon
2. Salle à manger — `600x600_SaM.jpg` — /collections/salle-a-manger
3. Bureau — `2_-_Pieces_600x600_Bureau.jpg` — /collections/bureau
4. Cuisine — `2_-_Pieces_600x600_Cuisine.jpg` — /collections/cuisine
5. Chambre — `2_-_Pieces_600x600_Chambre.jpg` — /collections/chambre
6. Entrée — `600x600_Entree.jpg` — /collections/entree
7. Jardin — `600x600_Outdoor.jpg` — /collections/jardin

> Filenames contain spaces/dashes exactly as written; reference them as `/images/<name>`. Define the two arrays using the `CategoryCard` type from `@/types`.

## Layout / spacing
- Section: white background, vertical padding ~28px top / ~28px bottom (section total height ≈ 305px). Toggle pills row then card row.
- Cards do not wrap; they scroll horizontally. Show ~7 cards across at 1440px.

## Responsive
- **Desktop:** ~7 cards visible, scrollable.
- **Mobile:** cards ~30-40vw wide, horizontal scroll, ~2.5 visible. Toggle stays centered.

## Foundation API
- `next/image`, `next/link`, `cn` from `@/lib/utils`, types from `@/types`. `"use client"` with `useState` for the active tab.
