# Phase 3 — Interaction & Motion Audit (clone vs original)

Captured via `/browse` on clone (localhost:3001) and live original (nvgallery.com), 2026-06-27.

| Behavior | Original | Clone | Verdict |
|---|---|---|---|
| **Header scroll state** | In-flow header is `static`; a separate sticky header appears white w/ black text on scroll; announcement bar hidden | Single `fixed` header swaps `bg-transparent text-white` → `bg-white text-black` at `scrollY>80`; announcement `hidden` when scrolled. Transition `0.3s cubic-bezier(.4,0,.2,1)` | ✅ Visual result matches (white sticky header, dark text, announcement hidden). Implementation differs but output is equivalent. |
| **HeroVideo** | `<video>` autoplay, muted, loop; "Découvrir" CTA only; no text overlay | `<video>` autoplay=true muted=true loop=true playsInline=true (playing); sources `hero-desktop.mp4` `(min-width:1024px)` + `hero-mobile.mp4`; "Découvrir" only | ✅ Matches. Desktop/mobile source swap present. |
| **"SHAPES SPEAK" text** | Not a DOM text element; it's the 06.2026 campaign baked into imagery (`Les_Iconiques_-_06.2026_-_Shapes_Speak.jpg`) | Same — no separate text element; appears only inside campaign images | ✅ NOT an extra element. No removal needed. |
| **CategorySlider toggle** | `Produits` / `Pièces` pills; Produits = Canapés, Chaises, Meubles, Luminaires, Jardin, Salle de bain, Kids, Literie, Fauteuils, Tables, Décoration | Toggle works, `aria-pressed` flips. Produits set = identical 11 labels. Pièces = Salon, Salle à manger, Bureau, Cuisine, Chambre, Entrée, Jardin (7) | ✅ Toggle works; Produits matches. ⚠ Verify Pièces label set/count vs original (original only renders active set). |
| **IconicsShowcase** | Prev/next arrows, numbered counter (xx / 10), color swatches | `Produit précédent` / `Produit suivant` arrows work; image advances; counter increments (01/10 → 02/10) | ✅ Arrows + counter work. ⚠ Confirm color swatches present & match (clone arrows found; swatches to verify in Phase 2 screenshots). |
| **CommunityGallery** | Third-party **Flowbox** UGC widget (content in iframe/lazy; 0 direct `<img>`) | Static recreation: 5 tiles, Instagram-handle captions (@thelodgeworkshop, @constammm_inna, @mihalavovska, @lenadhori), "Shop the look" CTA; horizontally scrollable (scrollW 1504 vs 1440) | ⚠ Structural difference (widget vs static). Height delta desktop 653→512. Acceptable as 1:1 visual recreation but tile count/size to confirm. |
| **Hovers** | opacity/underline micro-interactions | CTAs `transition: opacity 0.15s`, opacity→60% on hover; nav links same | ✅ Matches typical NV Gallery hover feel. |

**No interaction regressions found.** All dynamic affordances function. Open items folded into the gap report: Pièces label set, iconics color swatches, community tile count/size.
