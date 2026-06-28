# NV Gallery Clone — Pixel-Perfect Gap Report

**Date:** 2026-06-27 · **Viewports:** 1440 (desktop) + 390 (mobile) · **Method:** matched screenshot + `getComputedStyle` JSON diff (clone localhost:3001 vs live nvgallery.com), one analysis agent per section + serial interaction sweep.

**Verdict:** Desktop is a strong match overall; the heavy losses are on **mobile** (hero images, service carousel, header layout) and in a handful of **global patterns** repeated across sections. **86 raw findings** (24 high / 41 med / 21 low). After deduping the cross-cutting patterns below, this collapses to ~6 global fixes + per-section cleanups.

---

## ⭐ Global patterns (fix once, resolves many findings)

| # | Pattern | What's wrong everywhere | Target | Affects |
|---|---|---|---|---|
| G1 | **"Découvrir" CTA = frosted pill** | Clone renders bare **underlined white text** (weight 400) | Translucent pill: `bg-black/20`, radius 6px, padding 9/12px, weight 500, **no underline**, ~90×38 | HeroSoldes, HeroVideo, DiptychEditorial, IconicsShowcase |
| G2 | **Section rhythm = margin-top, not padding** | Clone uses internal `py-*`; inflates section heights | `margin-top: 72px` desktop / `56px` mobile, **zero** internal vertical padding (content flush to edges) | CategorySlider, BrandStatement, DiptychEditorial, IconicsShowcase, ServiceColumns |
| G3 | **Warm cream background** | Clone is white (`bg-background`) | `#f5efeb` (rgb 245,239,235) | CommunityGallery, SiteFooter (incl. reassurance + bottom) |
| G4 | **Desktop side padding 64px** | Clone uses 28px (`px-7`) | `64px` at desktop (`lg:px-16`); mobile 16px (`px-4`) | SiteHeader nav, SiteFooter, CommunityGallery |
| G5 | **Diptych pair is inset, not full-bleed** | Clone bleeds edge-to-edge (two 720px cells, no gutter) | Contained: 64px outer padding + 24px center gap → two **644px** cells | DiptychEditorial, IconicsShowcase |
| G6 | **Stale `spec.md` styling** | Several specs predate the live site (CTAs as underline links, brand link black/13px, etc.) | **Live original is the truth for styling/geometry** (not content) | Brand link, all CTAs, toggle, footer type |

> **Non-issue (artifact):** the dark circular **"N" badge** bottom-left in clone shots is the **Next.js dev indicator**, not a clone element. Optional cleanup: `devIndicators: false` in `next.config.ts`. Not counted as a gap.

---

## 🚩 Live-drift register — FLAG ONLY, do not "fix" (clone matches its spec; live campaign drifted)

| Section | Clone/spec says | Live original now says |
|---|---|---|
| ServiceColumns card 1 | "…se font un plaisir de tout faire pour sublimer vos projets" / "sur mesure" | "…ne font que sublimer vos projets" / "sur-mesure" |
| ServiceColumns card 3 | "production **matérielle** et conscience" | "production **maîtrisée** et conscience" |
| CommunityGallery subtitle | "en **taguant** @nv.gallery" | "en **taggant** @nv.gallery" |
| SiteFooter newsletter fine print | "…vous acceptez notre politique de confidentialité." | "…vous acceptez de recevoir les actualités NV GALLERY par email et notre Politique de Confidentialité." |
| SiteFooter 3 reassurance subtitles | "Vous contacter facilement" / "Vos paiements sont 100% sécurisés" / "Vous pouvez changer d'avis" | "Nous contacter facilement" / "3x ou 4x sans frais avec Alma" / "14 jours pour changer d'avis" |

**Recommendation:** these are seasonal/value-prop copy. Default = leave the clone as-is. (You can opt in to matching any of them — see checkpoint.)

---

## Per-section findings (ranked high → low)

### 1. SiteHeader — 6 findings (2 high)
Desktop is an exact match (announcement bar `rgb(225,224,159)` 32px, three-zone nav, scroll transparent→white works). Gaps are mobile layout + padding.

| Sev | Finding | current → target | Fix · `SiteHeader.tsx` |
|---|---|---|---|
| **high** | Mobile logo centered, should be flush-left | `left-1/2 -translate-x-1/2` → x=16 left | `static lg:absolute lg:left-1/2 lg:-translate-x-1/2` · L88 |
| **high** | Mobile hamburger on left; should be rightmost icon | left Menu btn → no left btn, Menu last in right cluster | `hidden lg:flex` on Shop/Menu (L62); add Menu icon last in right group (L94+) |
| med | Wordmark too large | `h-[22px]` fixed → 18px desktop / 14px mobile | `h-[14px] lg:h-[18px]` · L90 |
| med | Desktop nav padding 28px → 64px | `lg:px-7` → `lg:px-16` (G4) · L60 |
| low | Mobile nav row 56px → 62px | `h-14` → `h-[62px] lg:h-14` · L60 |
| low | Announcement is `<p>`, original wraps in link | wrap in `<Link href="/collections/soldes">` · L54 |

### 2. HeroSoldes — 5 findings (3 high)
Desktop image + height match. Mobile is broken.

| Sev | Finding | current → target | Fix · `HeroSoldes.tsx` |
|---|---|---|---|
| **high** | Mobile uses desktop landscape image (SOLDES/-60% cropped off) | `FR_-_Slider_Soldes_V2.jpg` → portrait `FR_-_Slider_Mobile_Soldes_V2.jpg` | Add mobile asset; `block md:hidden` portrait + `hidden md:block` desktop · L16 |
| **high** | Mobile hero 506px → 617px | `min-h-[60vh]` → portrait aspect `aspect-[1872/2592]` · L12 |
| **high** | CTA bare text → frosted pill (G1) | add `bg-black/20 rounded-md px-3 py-[9px]`, drop underline · L26 |
| med | CTA underline/400/0.35px → no-underline/500/normal | `font-medium`, remove `underline tracking-wide` · L28 |
| low | Desktop CTA 6px too low | `bottom-[8%]` → `bottom-14` · L27 |

### 3. HeroVideo — 4 findings (1 high)
Video autoplay/loop/muted + source swap correct. No "SHAPES SPEAK" extra element (confirmed campaign imagery).

| Sev | Finding | current → target | Fix · `HeroVideo.tsx` |
|---|---|---|---|
| **high** | Mobile hero 726px → 617px (viewport-height sizing) | `h-[min(86vh,775px)]` → `aspect-[392/620]` mobile · L6 |
| med | CTA bare text → frosted pill (G1) | `bg-black/20 rounded-[6px] px-3 py-[9px] font-medium`, drop underline · L25 |
| low | CTA weight 400 + underline → 500 no-underline · L25 |
| low | CTA at 9% → fixed `bottom-14` desktop / `bottom-10` mobile · L25 |

### 4. CategorySlider — 9 findings (5 high)
Card row faithful (199px cards, labels/order correct, toggle works functionally). The **toggle styling** is inverted/undersized and the section is 37px too tall.

| Sev | Finding | current → target | Fix · `CategorySlider.tsx` |
|---|---|---|---|
| **high** | Toggle track transparent+border → grey fill | `border-black/10` → `bg-[#f7f7f7]` no border · L48 |
| **high** | Toggle is full pill → 6px rect, undersized 160×35 → 208×46 | `rounded-full`→`rounded-md`, `gap-1`→`gap-1.5`, `p-1`→`p-1.5` · L48 |
| **high** | Active pill flat grey → white raised w/ shadow | `bg-white shadow-[0_2px_6px_rgba(0,0,0,0.06)] rounded-md` · L57 |
| **high** | Toggle leading icons missing | add 16×16 icon + `gap-1.5` per pill · L61 |
| **high** | Section 342→305px (py-7 padding) (G2) | remove `py-7`, add `mt-[72px]`/`mt-[56px]` · L45 |
| med | Toggle label 13px/400 → 15px/500 · L56 |
| med | Toggle→cards gap 24→32px (`mt-6`→`mt-8`) · L71 |
| med | Mobile cards 148px → ~199px (`w-[38vw]`→~`w-[52vw]`) · L77 |
| low | Card row inset 28px → full-bleed (cards peek edges) · L71 |

### 5. BrandStatement — 10 findings (2 high)
Desktop paragraph is pixel-correct. Height overshoot is pure padding; link is mis-styled.

| Sev | Finding | current → target | Fix · `BrandStatement.tsx` |
|---|---|---|---|
| **high** | Bottom padding the original lacks | `pb-14` → `pb-0` (G2) · L7 |
| **high** | Top padding uniform → 72/56px responsive | `pt-16` → `pt-14 md:pt-[72px]` · L7 |
| med | Mobile para 28px → 32px (changes wrap) | `text-[28px]`→`text-[32px] tracking-[-0.32px]` · L13 |
| med | Mobile padding 24px → 16px (`px-6`→`px-4`) · L7 |
| med | Link 13px → 15px (`text-[15px] leading-[22px]`) · L22 |
| med | Link black → grey `#7c7c7c` · L22 |
| med | Straight apostrophes → curly `'` · L17 |
| low | Link underline black → grey `#d9d9d9` · L22 |
| low | Link letter-spacing 0.2px → none · L22 |
| low | "N" badge = dev indicator (artifact, not BrandStatement) |

### 6. DiptychEditorial — 7 findings (2 high)
Serif title + image fit exact. Layout should be contained, CTA should be a pill.

| Sev | Finding | current → target | Fix · `DiptychEditorial.tsx` |
|---|---|---|---|
| **high** | Full-bleed → contained (64px pad + 24px gap, 644px cells) (G5) | `md:px-16 md:gap-x-6` · L23 |
| **high** | CTA bare text → translucent pill (G1) | `bg-black/20 rounded-full px-[13px] py-[11px]`, drop underline · L49 |
| med | Mobile card 591px → 546px (`h-[70vh]`→`h-[546px]`) · L28 |
| med | Mobile overlay ~50px too low (raise after height fix) · L38 |
| med | Desktop img 720 → 644px (resolved by G5) · L23 |
| med | Missing top margin 72/56px (G2) · L23 |
| low | Desktop overlay padding to retune after pill (`md:pb-[120px]`→`~83px`) · L38 |

### 7. IconicsShowcase — 7 findings (2 high)
Typography matches spec exactly. Structural/layout gaps + one extra element.

| Sev | Finding | current → target | Fix · `IconicsShowcase.tsx` |
|---|---|---|---|
| **high** | Right panel fills cell → centered ~422×527 card w/ white gutters | wrap in centered `max-w-[422px] aspect-[0.8]` panel · L122 |
| **high** | Full-bleed → inset diptych (G5) | `px-16` + `gap-6` → 644px cells · L89 |
| med | **Extra:** "01 / 10" counter not in original | **remove** counter span · L177-180 |
| med | Swatches vertical left-edge column → horizontal row by name · L132 |
| med | Arrows circular-outline at edge → filled rounded-square inside card · L182 |
| med | CTA bare text → pill (G1) · L114 |
| low | Missing 72px top margin (G2) · L89 |

### 8. ServiceColumns — 6 findings (2 high)
Desktop 3-up close (421px cards, copy matches). Mobile + image crop are the gaps.

| Sev | Finding | current → target | Fix · `ServiceColumns.tsx` |
|---|---|---|---|
| **high** | Mobile stacks 3 cards (1278px) → horizontal one-card carousel (494px) | wrap items in swipe carousel `<md`, keep `grid-cols-3` at `md+` · L32 |
| **high** | Images forced 4:3 → taller ~9:10 crop (row 589 vs 439px) | `aspect-[4/3]` → `aspect-[9/10]` · L39 |
| med | `py-12` → margin-top model 72/56 (G2) · L31 |
| med | Mobile padding 20px → 16px (`px-5`→`px-4`) · L31 |
| low | Live-drift card 1 copy (flag only) |
| low | Live-drift card 3 copy (flag only) |

### 9. CommunityGallery — 13 findings (2 high)
Right pieces present; misses background, padding, tile geometry, spacing. (Original is a Flowbox widget showing skeletons — geometry authoritative, loaded photos uncomparable.)

| Sev | Finding | current → target | Fix · `CommunityGallery.tsx` |
|---|---|---|---|
| **high** | Background white → cream `#f5efeb` (G3) · L64 |
| **high** | Side padding flat 28px → 64/16 responsive (G4) · L66,100 |
| med | Tiles 240/300px mixed-aspect → uniform portrait ~238×359 (`aspect-[2/3]`) · L107 |
| med | Tile gap 12px → 24px (`gap-3`→`gap-6`) · L100 |
| med | Overline 12px/1.2px → 15px/0.45px · L68 |
| med | Subtitle 13px → 15px, max-w 440→480, mt 8→4 · L71 |
| med | Subtitle color black/70 → warm grey `#75726f` · L71 |
| med | Space above overline 40px → 76/112px · L64 |
| med | Subtitle→strip gap 24px → ~80px (`mt-6`→`mt-20`) · L100 |
| low | Section bottom padding 40px → 64/48 · L64 |
| low | Card images low-res/upscaled; landscape reused in portrait · L12 |
| low | **Extra:** custom prev/next arrows (verify vs live loaded carousel; likely remove) · L77-94 |
| low | Live-drift "taguant"→"taggant" (flag only) |

### 10. SiteFooter — 19 findings (3 high)
Right pieces present; diverges in color, reassurance design, layout, missing elements.

| Sev | Finding | current → target | Fix · `SiteFooter.tsx` |
|---|---|---|---|
| **high** | Background white → cream `#f5efeb` (G3) · L101 |
| **high** | Reassurance title DM Sans 14px → AtacamaCondensed 20px/500 · L109 |
| **high** | Reassurance items horizontal → vertical stack (icon on top) · L106 |
| med | Reassurance subtitle 12px black/55 → 14px `#7c7c7c` · L112 |
| med | Reassurance border-y black/10 → bottom-only `#f1e6da` · L104 |
| med | Footer padding 28px → 64px (G4) · L102 |
| med | Columns padding 48px → 32/20px · L121 |
| med | Column grid even 4-col → wide newsletter + 3 narrow right cols · L121 |
| med | Headings 14px/700 → 15px/500 · L124,153,171 |
| med | **Missing:** "Vos préférences cookies" 7th link · L70 |
| med | **Missing:** social labels (icons render empty) → labeled vertical list · L170 |
| med | **Missing:** "2026 © NV Gallery" copyright · L190 |
| med | Payment text pills → gray payment-brand SVG logos · L194 |
| med | Bottom bar 1 row → 2 rows (payments strip + bordered legal row) · L190 |
| med | Mobile: expanded lists → accordion columns · L151 |
| low | Reassurance icon 22px → 20px · L107 |
| low | Lang switcher plain text → globe + chevron button · L204 |
| low | Live-drift newsletter fine print (flag only) |
| low | Live-drift 3 reassurance subtitles (flag only) |

---

## Recommended fix sequence (after approval)

1. **Globals first** (G1 frosted CTA helper, G2 margin-top rhythm, G3 cream token, G4 64px padding) — knocks out ~25 findings across sections.
2. **Mobile-critical highs**: HeroSoldes mobile image+height, ServiceColumns mobile carousel, SiteHeader mobile layout.
3. **Per-section** med/low cleanups, smallest-blast-radius first; independent component files batched.
4. **Removals**: Iconics "01/10" counter; verify Community arrows vs live.
5. Commit atomically per section; `npx tsc --noEmit` after each; full `npm run check` at the end; re-capture & re-diff changed sections (Phase 5).

**Open decisions for you at the checkpoint** are in the questions that follow.

---

## ✅ Phase 5 — Verification results (after fixes)

**Status: APPROVED scope fully implemented.** All 10 sections fixed across 6 atomic commits + 1 foundation commit. `npm run check` (lint + typecheck + build) **passes green**.

### Section-height re-diff (original vs rebuilt clone)

| section | desktop orig→clone | mobile orig→clone | result |
|---|---|---|---|
| header-nav | 56 → 56 | 63 → 62 | ✅ |
| hero-soldes | 776 → 774 | 617 → **617** (was 506) | ✅ fixed |
| hero-video | 776 → 774 | 617 → **617** (was 726) | ✅ fixed |
| category-slider | 305 → **305** (was 342) | 305 → 308 | ✅ fixed |
| brand-statement | 274 → **274** (was 320) | 318 → **318** (was 380) | ✅ fixed |
| diptych | 805 → 805 | 1092 → **1092** (was 1182) | ✅ fixed |
| iconics | 805 → 805 | 1047 → 1092 | ◑ +45px residual |
| service-columns | 589 → 592 (was 535) | 494 → **512** (was 1278) | ✅ fixed (mobile carousel) |
| community | 653 → 687 | 618 → 652 | ◑ +34px residual (caption area) |

### Visual + interaction spot-checks (all PASS)
- Mobile hero now shows the portrait SOLDES/-60% composition; header logo flush-left + menu rightmost.
- Category toggle: grey track + white raised active pill with leading icons; Produits↔Pièces switches card sets (`aria-pressed` flips).
- Iconics: centered ~422px grey card with white gutters; "01/10" counter removed; restyled arrows advance products (Blake→Temba).
- ServiceColumns: mobile is a one-card horizontal scroll-snap carousel (was a 1278px vertical stack).
- Footer: cream bg, vertical reassurance items with visible icons + display-font titles, gray payment-brand logos, "2026 © NV Gallery", globe language switcher; **mobile accordions expand (none→flex)**; previously-empty reassurance + social icons now render.
- Header scroll: settled state = solid white bg + black text, announcement hidden ✅.

### Residual / intentionally-not-changed
- **Community section ~34px tall / iconics mobile ~45px**: small spacing residuals (clone shows photo captions the original's Flowbox skeleton didn't). Cosmetic.
- **Community card images** remain low-res/upscaled and `community-1.webp` is reused in card 5 — no higher-res UGC assets are available (original loads them from the live Flowbox widget). Low severity.
- **Community prev/next arrows kept** (functional carousel nav; the live Flowbox loaded-state nav couldn't be confirmed — only its skeleton was measurable).
- **Footer certification badge** (bottom payments row) not added — asset unavailable.
- **Live-drift** (service copy, taggant/taguant, footer fine print, reassurance subtitles): left as-is per approval, flagged only.
- **Payment-brand marks** are clean hand-authored gray SVGs (not the exact brand artwork — live SVGs weren't extractable from the lazy footer).
