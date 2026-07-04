import Image from "next/image";
import Link from "next/link";

import { cn } from "@/lib/utils";
import type { ThreeUpItem } from "@/types";

const items: ThreeUpItem[] = [
  {
    title: "THE NV CLUB FOR PROS",
    body: "More than just a service, it's a discreet partner whose tailor-made support and exclusive benefits only enhance your projects.",
    image: "/images/Adobe_Express_-_file.jpg",
    href: "/pages/espace-pro",
  },
  {
    title: "NEED HELP?",
    body: "We're listening. Our responsive customer service team is here to assist you with your project and answer all your questions. Simply fill out the form and we'll get back to you quickly.",
    image:
      "/images/5_-_2000x2000_1_1_Besoin_d_aide_d546b209-2045-452c-bd1a-fc7d6a88077c.jpg",
    href: "/pages/contact-sav",
  },
  {
    title: "OUR COMMITMENTS",
    body: "Since our beginnings, we have worked towards responsible creation, where controlled production and awareness unite to reduce our impact.",
    image: "/images/three-up-2.png",
    href: "/pages/nos-engagements",
  },
];

export function ServiceColumns() {
  return (
    <section className="mt-14 bg-background pb-20 md:mt-[72px] md:px-16">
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
            <h3 className="mt-4 text-[15px] font-bold uppercase leading-[22px] tracking-[0.04em] text-black">
              {item.title}
            </h3>
            <p className="mt-2 text-[15px] leading-[22px] text-black/70">
              {item.body}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
