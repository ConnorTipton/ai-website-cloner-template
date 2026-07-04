"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { CouchIcon, RoomsIcon } from "@/components/icons";
import type { CategoryCard } from "@/types";

const PRODUITS: CategoryCard[] = [
  { label: "Armchairs", image: "/images/600x600_Aurore.jpg", href: "/collections/fauteuils" },
  { label: "Tables", image: "/images/table.jpg", href: "/collections/tables" },
  { label: "Decor", image: "/images/600x600_Cowara.jpg", href: "/collections/decoration" },
  { label: "Sofas", image: "/images/600x600_Elea.jpg", href: "/collections/canapes" },
  { label: "Chairs", image: "/images/600x600_Orea.jpg", href: "/collections/chaises" },
  { label: "Furniture", image: "/images/etagere.jpg", href: "/collections/meubles" },
  { label: "Lighting", image: "/images/600x600_Powers.jpg", href: "/collections/luminaires" },
  { label: "Garden", image: "/images/outdoor.jpg", href: "/collections/jardin" },
  { label: "Bathroom", image: "/images/sdb.jpg", href: "/collections/salle-de-bain" },
  { label: "Kids", image: "/images/kids.jpg", href: "/collections/kids" },
  { label: "Bedding", image: "/images/lit.jpg", href: "/collections/literie" },
];

const PIECES: CategoryCard[] = [
  { label: "Living Room", image: "/images/600x600_Salon.jpg", href: "/collections/salon" },
  { label: "Dining Room", image: "/images/600x600_SaM.jpg", href: "/collections/salle-a-manger" },
  { label: "Office", image: "/images/2_-_Pieces_600x600_Bureau.jpg", href: "/collections/bureau" },
  { label: "Kitchen", image: "/images/2_-_Pieces_600x600_Cuisine.jpg", href: "/collections/cuisine" },
  { label: "Bedroom", image: "/images/2_-_Pieces_600x600_Chambre.jpg", href: "/collections/chambre" },
  { label: "Entryway", image: "/images/600x600_Entree.jpg", href: "/collections/entree" },
  { label: "Garden", image: "/images/600x600_Outdoor.jpg", href: "/collections/jardin" },
  { label: "Bathroom", image: "/images/2_-_Pieces_600x600_Salle_de_bain.jpg", href: "/collections/salle-de-bain" },
];

// Render each set this many times so the row can wrap seamlessly in both
// directions (no visible seam — every copy is identical).
const LOOP = 3;

// Critically-damped smooth approach (Unity's SmoothDamp). Eases `current`
// toward `target` while respecting the incoming velocity, so a fling flows
// straight into the settle with no zero-velocity stall and no overshoot.
// Returns [nextPosition, nextVelocity].
const smoothDamp = (
  current: number,
  target: number,
  velocity: number,
  smoothTime: number,
  dt: number,
): [number, number] => {
  const omega = 2 / smoothTime;
  const x = omega * dt;
  const exp = 1 / (1 + x + 0.48 * x * x + 0.235 * x * x * x);
  const change = current - target;
  const temp = (velocity + omega * change) * dt;
  let nextVel = (velocity - omega * temp) * exp;
  let nextPos = target + (change + temp) * exp;
  // Overshoot clamp: a discrete step can cross the target, and the correction
  // back the next frame is exactly the shimmer/vibration seen on settle. A
  // spring that can't pass the target can't oscillate — snap to it instead.
  if (target - current > 0 === nextPos > target) {
    nextPos = target;
    nextVel = 0;
  }
  return [nextPos, nextVel];
};

type TabId = "produits" | "pieces";

const TABS: { id: TabId; label: string; Icon: React.FC<React.SVGProps<SVGSVGElement>> }[] = [
  { id: "produits", label: "Products", Icon: CouchIcon },
  { id: "pieces", label: "Rooms", Icon: RoomsIcon },
];

export function CategorySlider() {
  const [active, setActive] = useState<TabId>("produits");
  const cards = active === "produits" ? PRODUITS : PIECES;

  // Infinite drag-to-scroll carousel with fling momentum + center snap.
  // The set is rendered LOOP times and the scroll stays parked inside the middle
  // copy, so scrolling/dragging past either end wraps around with no seam.
  const trackRef = useRef<HTMLDivElement>(null);
  const setWidth = useRef(0); // width of one full copy of the set
  const drag = useRef({
    down: false,
    moved: false,
    lastX: 0,
    totalDx: 0,
    velocity: 0, // px per ms, smoothed
    lastT: 0,
    pointerId: 0,
  });
  const rafId = useRef(0);
  const animating = useRef(false); // a momentum/snap animation owns the scroll
  const settleTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  // True for the instant after WE write scrollLeft (recenter / wrap / glide) so
  // the scroll event it fires is recognised as our own echo and never mistaken
  // for a user scroll. Programmatic motion must never trigger an auto-snap —
  // this is what keeps the row still on load/resize and stops the settle shimmer.
  const programmatic = useRef(false);

  // Fling feel. FRICTION only sets how far a release is *projected* to coast
  // (distance ≈ v0 · FRICTION / (1 − FRICTION)); that projected point is then
  // snapped to a card. 0.93 + the cap lands a firm fling ~3 cards onward.
  const FRICTION = 0.93;
  const MAX_FLING = 70; // px/frame cap so a hard fling can't overshoot wildly
  const SMOOTH_TIME = 0.34; // s — settle time of the unified glide-to-card motion

  const cancelAnim = () => {
    if (rafId.current) cancelAnimationFrame(rafId.current);
    rafId.current = 0;
    animating.current = false;
  };

  // Measure one copy's width and recenter on the middle copy. Re-runs when the
  // active set changes and on resize (card widths are viewport-relative).
  const recenter = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setWidth.current = el.scrollWidth / LOOP;
    el.scrollLeft = setWidth.current; // start of the middle copy
  }, []);

  useEffect(() => {
    recenter();
  }, [recenter, active]);

  useEffect(() => {
    const onResize = () => recenter();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [recenter]);

  useEffect(() => () => {
    if (rafId.current) cancelAnimationFrame(rafId.current);
    if (settleTimer.current) clearTimeout(settleTimer.current);
  }, []);

  // Center-to-center distance between adjacent cards (card width + gap).
  const cardPitch = (el: HTMLDivElement) => {
    const a = el.querySelectorAll<HTMLAnchorElement>("a");
    if (a.length < 2) return el.clientWidth;
    return a[1].getBoundingClientRect().left - a[0].getBoundingClientRect().left;
  };

  // ONE unified motion for both fling-release and settle-after-native-scroll.
  // We project where the throw would naturally coast to, pick the card nearest
  // *that* point (so a fast scroll carries forward to the next card instead of
  // snapping back), then glide there with a velocity-seeded critically-damped
  // spring — continuous from the throw, so there is no stall and no jerk.
  // `pointerVel` is pointer px/ms (negative = dragging left = scrolling forward);
  // pass 0 for native scrolls that have already coasted to rest.
  const startGlide = (pointerVel: number) => {
    const el = trackRef.current;
    if (!el) return;
    const pitch = cardPitch(el);

    // Pointer-left advances scrollLeft, so scroll velocity is the negation.
    let velFrame = -pointerVel * 16.67; // px/frame
    velFrame = Math.max(-MAX_FLING, Math.min(MAX_FLING, velFrame));
    const projected = (velFrame * FRICTION) / (1 - FRICTION); // px it would coast

    // Find the card nearest the centre now, then aim at the card `n` positions
    // along (n derived from the projected coast, so a fast throw carries forward
    // instead of snapping back). Targeting the real element's centre — rather
    // than multiplying an averaged pitch — avoids sub-pixel drift on long throws.
    const list = el.querySelectorAll<HTMLAnchorElement>("a");
    if (list.length === 0) return;
    const center = el.getBoundingClientRect().left + el.clientWidth / 2;
    let nearestIdx = 0;
    let nearestDelta = 0;
    let bestDist = Infinity;
    list.forEach((card, i) => {
      const r = card.getBoundingClientRect();
      const d = r.left + r.width / 2 - center;
      if (Math.abs(d) < bestDist) {
        bestDist = Math.abs(d);
        nearestIdx = i;
        nearestDelta = d;
      }
    });
    const n = Math.round((projected - nearestDelta) / pitch);
    const ti = Math.max(0, Math.min(list.length - 1, nearestIdx + n));
    const tr = list[ti].getBoundingClientRect();
    const target = tr.left + tr.width / 2 - center; // exact px to centre that card
    // Deadzone: with no fling, if a card is already within a few px of centre,
    // do nothing. Re-correcting a sub-pixel residual (which the post-glide scroll
    // event would otherwise re-trigger) is what made it shimmer into place.
    if (Math.abs(velFrame) < 0.5 && Math.abs(target) < 3) return;

    // Drive the spring in a *relative* frame (distance travelled, starting at 0)
    // so the loop repositioning in onScroll — which shifts absolute scrollLeft by
    // a whole copy — never disturbs it. `pos` carries full precision while only
    // integer deltas reach scrollLeft, so sub-pixel progress can't be lost to
    // rounding (which would otherwise stall the glide ~5px short).
    let pos = 0;
    let applied = 0; // integer px already written
    let vel = velFrame * 60; // px/s, seeds the spring with the release speed
    let last = performance.now();
    let frames = 0;
    animating.current = true;
    const tick = () => {
      const node = trackRef.current;
      if (!node) {
        animating.current = false;
        return;
      }
      const now = performance.now();
      const dt = Math.min(0.032, (now - last) / 1000);
      last = now;
      const [nextPos, nextVel] = smoothDamp(pos, target, vel, SMOOTH_TIME, dt);
      pos = nextPos;
      vel = nextVel;
      const want = Math.round(pos);
      if (want !== applied) {
        node.scrollLeft += want - applied;
        applied = want;
      }
      if ((Math.abs(target - pos) < 0.5 && Math.abs(vel) < 24) || ++frames > 150) {
        const end = Math.round(target);
        if (end !== applied) node.scrollLeft += end - applied; // land centred
        animating.current = false;
        rafId.current = 0;
        return;
      }
      rafId.current = requestAnimationFrame(tick);
    };
    rafId.current = requestAnimationFrame(tick);
  };

  // Keep the scroll inside the middle copy (invisible wrap), then — for native
  // scrolls (trackpad/wheel/touch) — snap to center once motion settles.
  const onScroll = () => {
    const el = trackRef.current;
    const w = setWidth.current;
    if (!el || w === 0) return;
    if (el.scrollLeft >= w * 2) el.scrollLeft -= w;
    else if (el.scrollLeft < w) el.scrollLeft += w;

    if (drag.current.down || animating.current) return;
    if (settleTimer.current) clearTimeout(settleTimer.current);
    settleTimer.current = setTimeout(() => {
      if (!drag.current.down && !animating.current) startGlide(0);
    }, 110);
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = trackRef.current;
    if (!el || e.button !== 0) return;
    cancelAnim(); // grabbing takes over any running momentum/snap
    if (settleTimer.current) clearTimeout(settleTimer.current);
    drag.current = {
      down: true,
      moved: false,
      lastX: e.clientX,
      totalDx: 0,
      velocity: 0,
      lastT: performance.now(),
      pointerId: e.pointerId,
    };
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = trackRef.current;
    if (!el || !drag.current.down) return;
    const now = performance.now();
    const dx = e.clientX - drag.current.lastX;
    const dt = Math.max(1, now - drag.current.lastT);
    drag.current.lastX = e.clientX;
    drag.current.lastT = now;
    drag.current.totalDx += dx;
    if (!drag.current.moved && Math.abs(drag.current.totalDx) > 4) {
      drag.current.moved = true;
      el.setPointerCapture(e.pointerId);
    }
    if (drag.current.moved) {
      el.scrollLeft -= dx; // incremental; onScroll handles wrap
      // Smooth the velocity so a brief pause before release kills the fling.
      drag.current.velocity = 0.8 * (dx / dt) + 0.2 * drag.current.velocity;
    }
  };

  const endDrag = () => {
    if (!drag.current.down) return;
    drag.current.down = false;
    if (!drag.current.moved) return; // a tap: let the click navigate
    // Stale velocity (held still before releasing) shouldn't fling.
    if (performance.now() - drag.current.lastT > 60) drag.current.velocity = 0;
    startGlide(drag.current.velocity);
  };

  // Swallow the click that fires after a drag so cards don't navigate mid-pull.
  const onClickCapture = (e: React.MouseEvent<HTMLDivElement>) => {
    if (drag.current.moved) {
      e.preventDefault();
      e.stopPropagation();
      drag.current.moved = false;
    }
  };

  return (
    <section className="mt-14 bg-background md:mt-[72px]">
      {/* Toggle pills — grey track, white raised active pill with leading icon */}
      <div className="flex justify-center px-7">
        <div className="inline-flex items-center gap-1.5 rounded-md bg-nv-panel p-1.5">
          {TABS.map((tab) => {
            const isActive = active === tab.id;
            const Icon = tab.Icon;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActive(tab.id)}
                aria-pressed={isActive}
                className={cn(
                  "flex items-center gap-1.5 rounded-md px-3.5 py-1.5 text-[15px] font-medium leading-[22px] transition-colors",
                  isActive
                    ? "bg-white text-black shadow-[0_2px_6px_rgba(0,0,0,0.06)]"
                    : "text-black/55 hover:text-black/80",
                )}
              >
                <Icon className="h-4 w-4" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Card row — full-bleed infinite draggable carousel. Cards sit flush to
          the viewport edges and scale with the viewport (~13.8vw desktop). The
          set is rendered LOOP times so scrolling wraps around endlessly. */}
      <div
        key={active}
        ref={trackRef}
        onScroll={onScroll}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onClickCapture={onClickCapture}
        className="no-scrollbar mt-8 flex cursor-grab gap-3 overflow-x-auto select-none transition-opacity duration-300 active:cursor-grabbing lg:gap-6"
      >
        {Array.from({ length: LOOP }).flatMap((_, copy) =>
          cards.map((card) => {
            const isClone = copy > 0;
            return (
              <Link
                key={`${copy}-${card.label}`}
                href={card.href}
                draggable={false}
                aria-hidden={isClone || undefined}
                tabIndex={isClone ? -1 : undefined}
                className="group flex w-[51vw] shrink-0 flex-col lg:w-[13.8vw]"
              >
                <div className="relative aspect-square w-full overflow-hidden bg-nv-panel">
                  <Image
                    src={card.image}
                    alt={card.label}
                    fill
                    sizes="(min-width: 1024px) 14vw, 51vw"
                    draggable={false}
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <span className="mt-2 text-center text-[13px] font-medium text-black">
                  {card.label}
                </span>
              </Link>
            );
          }),
        )}
      </div>
    </section>
  );
}
