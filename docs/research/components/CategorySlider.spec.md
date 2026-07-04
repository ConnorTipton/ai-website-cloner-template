# CategorySlider Specification

## Overview
- **Target file:** `src/components/CategorySlider.tsx`
- **Screenshots:** `docs/design-references/sec-minislider.png` (Produits, default), `docs/design-references/sec-minislider-pieces.png` (Pièces)
- **Interaction model:** click-driven tabs (toggle "Produits" / "Pièces") + a horizontally-scrollable card row. `"use client"`.

## Structure
1. **Toggle pills (centered, above the row):** a small pill group with two options: `Produits` (active by default) and `Pièces`. Active pill has a subtle light-grey filled background (`bg-black/[0.05]` rounded-full) with black text; inactive is plain text grey (`text-black/50`). Small: DM Sans ~13px, padding ~6px 14px, the group sits in a rounded-full container with a hairline border `border-black/10`. Center the group horizontally. Gap small.
2. **Card row:** a full-bleed horizontal **draggable carousel**, `overflow-x-auto`, `no-scrollbar`, **no side padding** (first card sits flush to the viewport's left edge, `leftEdge: 0`). Measured against the live site:
   - **Card width is fluid**, not fixed: **`13.8vw` on desktop** (≥1024px → 199px @1440, 260px @1880) and **`51vw` on mobile/tablet** (<1024px → 191px @375). Breakpoint between the two sizings is ~1000–1024px; use Tailwind `lg:` (1024).
   - **Gap: 12px mobile / 24px desktop** (`gap-3 lg:gap-6`).
   - Card = vertical stack: a **square image** (`aspect-square`, `object-cover`, **sharp corners — `border-radius: 0`, NOT rounded**) then a **label** below it (centered, DM Sans ~13px, weight 500, black, margin-top 8px).
   - Whole card is a link to the collection.
   - On hover: image slight zoom (`scale-[1.03] transition`) — keep subtle.
   - **Scroll mechanism:** the original is a drag carousel (translateX, not native scroll). Implement **pointer drag-to-scroll** on the overflow container (`cursor-grab` / `active:cursor-grabbing`, `select-none`) so a mouse can pull the row; suppress the post-drag click so cards don't navigate mid-pull. Native overflow scroll stays for touch/trackpad.
   - **Infinite loop (circular):** the set is rendered `LOOP = 3` times and the scroll position is parked inside the middle copy. An `onScroll` handler jumps the position back/forward by exactly one copy width whenever it drifts out of that copy — content is identical, so the wrap is invisible and the row circles around endlessly in both directions. Drag uses *incremental* deltas (not absolute) so it stays compatible with the mid-scroll wrap. Recenter on mount, tab switch, and resize (`recenter()` measures `scrollWidth / LOOP`). Clone copies (`copy > 0`) get `aria-hidden` + `tabIndex={-1}` so screen readers / keyboard see one clean set.
   - **Unified fling-to-snap (`startGlide`):** momentum and snap are ONE continuous motion, not two phases — this is what removes the mid-settle stall and the backward yank. On release: (1) smoothed pointer velocity → projected coast distance `v0·FRICTION/(1−FRICTION)` (capped at `MAX_FLING`); (2) pick the card `n = round((projected − nearestDelta)/pitch)` positions along — i.e. the card nearest where the throw would *actually* land, so a fast scroll **carries forward** to the next card instead of snapping back; (3) glide there with a velocity-seeded **critically-damped spring** (`smoothDamp`, `SMOOTH_TIME ≈ 0.34s`). Seeding the spring with the release velocity means no zero-velocity restart → no stall; critical damping means no overshoot/bounce; the projected-forward target means the motion is monotonic in the travel direction (never reverses). Soft fling ≈ 1 card, firm ≈ 3. A pause-before-release (>60ms) zeroes velocity → pure settle.
   - **Implementation details that matter:** the spring runs in a **relative frame** (`pos` from 0, only deltas written to `scrollLeft`) so the `onScroll` loop-repositioning never disturbs it; `scrollLeft` is integer-rounded in some browsers, so `pos` is kept in full precision and only `Math.round(pos)` deltas are committed (otherwise sub-pixel tail movement rounds to 0 and stalls ~5px short — which also used to leave a runaway rAF). The target is the exact card-center distance, so it lands within ≤1px. Native scrolls (trackpad/wheel/touch) reuse the same glide via a ~110ms settle-debounce in `onScroll` with `startGlide(0)`. An `animating` flag + the drag-down flag keep the debounce and the glide from fighting; a `frames > 150` guard backstops termination. Net effect: continuous fling that flows forward and locks dead-centre under the heading, no stall, no snap-back.
   - **No settle shimmer:** two things were causing a 1px vibration as it locked in, both fixed. (1) `smoothDamp` has an **overshoot clamp** — if a discrete step would cross the target it snaps to it; a spring that can't pass the target can't oscillate. (2) `startGlide` no-ops when there's no fling and a card is already within **3px** of centre (`Math.abs(velFrame) < 0.5 && Math.abs(target) < 3`), so the scroll event fired by the glide's own final write can't re-trigger a sub-pixel "correction" that ping-pongs. Verified by recording the settle trajectory: **0 direction reversals**, tail dead-flat.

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
8. Salle de bain — `2_-_Pieces_600x600_Salle_de_bain.jpg` — /collections/salle-de-bain (room-scene bathroom, original CDN `lifestyle-0.jpg`; distinct from the Produits `sdb.jpg` product shot)

> Filenames contain spaces/dashes exactly as written; reference them as `/images/<name>`. Define the two arrays using the `CategoryCard` type from `@/types`.

## Layout / spacing
- Section: white background, vertical padding ~28px top / ~28px bottom. Toggle pills row then card row.
- Cards do not wrap; they scroll horizontally (full-bleed, flush to both viewport edges). ~6.5 cards visible at 1440px.

## Responsive
- **Desktop (≥1024px):** card `13.8vw`, gap 24px, ~6.5 cards visible, drag-scrollable.
- **Mobile/tablet (<1024px):** card `51vw`, gap 12px, ~1.85 cards visible (next card peeks). Toggle stays centered.

## Foundation API
- `next/image`, `next/link`, `cn` from `@/lib/utils`, types from `@/types`. `"use client"` with `useState` for the active tab.
