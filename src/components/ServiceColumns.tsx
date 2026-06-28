import Image from "next/image";
import Link from "next/link";

import { cn } from "@/lib/utils";
import type { ThreeUpItem } from "@/types";

const items: ThreeUpItem[] = [
  {
    title: "THE NV CLUB POUR LES PROS",
    body: "Plus qu'un service, c'est un partenaire discret dont l'accompagnement sur mesure et les avantages exclusifs se font un plaisir de tout faire pour sublimer vos projets.",
    image: "/images/Adobe_Express_-_file.jpg",
    href: "/pages/espace-pro",
  },
  {
    title: "BESOIN D'AIDE ?",
    body: "On vous écoute. Notre service client réactif est là pour vous accompagner dans votre aménagement et répondre à toutes vos questions. Remplissez simplement le formulaire et nous reviendrons vers vous rapidement.",
    image:
      "/images/5_-_2000x2000_1_1_Besoin_d_aide_d546b209-2045-452c-bd1a-fc7d6a88077c.jpg",
    href: "/pages/contact-sav",
  },
  {
    title: "NOS ENGAGEMENTS",
    body: "Depuis nos débuts, nous œuvrons pour une création responsable, où production matérielle et conscience s'unissent afin de réduire notre impact.",
    image: "/images/three-up-2.png",
    href: "/pages/nos-engagements",
  },
];

export function ServiceColumns() {
  return (
    <section className="mt-14 bg-background md:mt-[72px] md:px-16">
      {/* Mobile: horizontal one-card scroll-snap carousel; desktop: 3-up grid */}
      <div className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0">
        {items.map((item) => (
          <Link
            key={item.title}
            href={item.href ?? "#"}
            className="group block w-[85vw] shrink-0 snap-start md:w-auto"
          >
            <div className="relative aspect-[9/10] w-full overflow-hidden">
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(min-width: 768px) 33vw, 85vw"
                className={cn(
                  "object-cover transition-transform duration-500 ease-out",
                  "group-hover:scale-105",
                )}
              />
            </div>
            <h3 className="mt-4 text-[13px] font-bold uppercase tracking-[0.04em] text-black">
              {item.title}
            </h3>
            <p className="mt-2 text-[13px] leading-5 text-black/70">
              {item.body}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
