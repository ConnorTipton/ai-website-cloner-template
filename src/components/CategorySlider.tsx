"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { CouchIcon, RoomsIcon } from "@/components/icons";
import type { CategoryCard } from "@/types";

const PRODUITS: CategoryCard[] = [
  { label: "Fauteuils", image: "/images/600x600_Aurore.jpg", href: "/collections/fauteuils" },
  { label: "Tables", image: "/images/table.jpg", href: "/collections/tables" },
  { label: "Décoration", image: "/images/600x600_Cowara.jpg", href: "/collections/decoration" },
  { label: "Canapés", image: "/images/600x600_Elea.jpg", href: "/collections/canapes" },
  { label: "Chaises", image: "/images/600x600_Orea.jpg", href: "/collections/chaises" },
  { label: "Meubles", image: "/images/etagere.jpg", href: "/collections/meubles" },
  { label: "Luminaires", image: "/images/600x600_Powers.jpg", href: "/collections/luminaires" },
  { label: "Jardin", image: "/images/outdoor.jpg", href: "/collections/jardin" },
  { label: "Salle de bain", image: "/images/sdb.jpg", href: "/collections/salle-de-bain" },
  { label: "Kids", image: "/images/kids.jpg", href: "/collections/kids" },
  { label: "Literie", image: "/images/lit.jpg", href: "/collections/literie" },
];

const PIECES: CategoryCard[] = [
  { label: "Salon", image: "/images/600x600_Salon.jpg", href: "/collections/salon" },
  { label: "Salle à manger", image: "/images/600x600_SaM.jpg", href: "/collections/salle-a-manger" },
  { label: "Bureau", image: "/images/2_-_Pieces_600x600_Bureau.jpg", href: "/collections/bureau" },
  { label: "Cuisine", image: "/images/2_-_Pieces_600x600_Cuisine.jpg", href: "/collections/cuisine" },
  { label: "Chambre", image: "/images/2_-_Pieces_600x600_Chambre.jpg", href: "/collections/chambre" },
  { label: "Entrée", image: "/images/600x600_Entree.jpg", href: "/collections/entree" },
  { label: "Jardin", image: "/images/600x600_Outdoor.jpg", href: "/collections/jardin" },
];

type TabId = "produits" | "pieces";

const TABS: { id: TabId; label: string; Icon: React.FC<React.SVGProps<SVGSVGElement>> }[] = [
  { id: "produits", label: "Produits", Icon: CouchIcon },
  { id: "pieces", label: "Pièces", Icon: RoomsIcon },
];

export function CategorySlider() {
  const [active, setActive] = useState<TabId>("produits");
  const cards = active === "produits" ? PRODUITS : PIECES;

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

      {/* Card row — full-bleed carousel */}
      <div
        key={active}
        className="no-scrollbar mt-8 flex gap-4 overflow-x-auto transition-opacity duration-300"
      >
        {cards.map((card) => (
          <Link
            key={card.label}
            href={card.href}
            className="group flex w-[52vw] shrink-0 flex-col first:ml-7 last:mr-7 sm:w-[199px]"
          >
            <div className="relative aspect-square w-full overflow-hidden rounded-md bg-nv-panel">
              <Image
                src={card.image}
                alt={card.label}
                fill
                sizes="(min-width: 640px) 199px, 52vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
            <span className="mt-2 text-center text-[13px] font-medium text-black">
              {card.label}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
