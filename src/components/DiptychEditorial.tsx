import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import type { DiptychCard } from "@/types";

const cards: DiptychCard[] = [
  {
    title: "Le jardin",
    image: "/images/Categories_Le_Jardin_-_04.2026_-_Solar.jpg",
    href: "/collections/jardin",
    cta: "Découvrir",
  },
  {
    title: "Offres combos",
    image: "/images/Categories_Offres_Combos_-_06.2026_-_Shapes_Speak.jpg",
    href: "/collections/offres-combos",
    cta: "Découvrir",
  },
];

export function DiptychEditorial() {
  return (
    <section className="mt-14 grid grid-cols-1 md:mt-[72px] md:grid-cols-2 md:gap-x-6 md:px-16">
      {cards.map((card) => (
        <Link
          key={card.href}
          href={card.href}
          className="group relative block h-[546px] overflow-hidden md:h-[805px]"
        >
          <Image
            src={card.image}
            alt={card.title}
            fill
            sizes="(min-width: 768px) 644px, 100vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 flex flex-col items-center px-6 pb-[133px] text-center text-white md:pb-[83px]">
            <h2
              className={cn(
                "font-display-contrast font-normal text-white",
                "text-[44px] leading-[48px] tracking-[-0.44px]",
                "md:text-[68px] md:leading-[74px] md:tracking-[-0.68px]",
              )}
            >
              {card.title}
            </h2>
            {card.cta ? (
              <span className="mt-3 inline-flex items-center justify-center rounded-full border border-transparent bg-black/20 px-[13px] py-[11px] text-[15px] font-medium leading-[18px] text-white transition group-hover:bg-black/30">
                {card.cta}
              </span>
            ) : null}
          </div>
        </Link>
      ))}
    </section>
  );
}
