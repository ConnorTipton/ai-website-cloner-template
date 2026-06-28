"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeftIcon, ArrowRightIcon } from "@/components/icons";
import type { CommunityPost } from "@/types";

const posts: CommunityPost[] = [
  {
    image: "/images/community/community-1.webp",
    handle: "@thelodgeworkshop",
    href: "#",
  },
  {
    image: "/images/community/community-2.webp",
    handle: "@constammm_inna",
    href: "#",
  },
  {
    image: "/images/community/community-3.webp",
    handle: "@mihalavovska",
    href: "#",
  },
  {
    image: "/images/community/community-4.webp",
    handle: "@mihalavovska",
    href: "#",
  },
  {
    image: "/images/community/community-1.webp",
    handle: "@lenadhori",
    href: "#",
  },
];

function instagramUrl(handle: string): string {
  return `https://instagram.com/${handle.replace(/^@/, "")}`;
}

export function CommunityGallery() {
  const scrollerRef = useRef<HTMLUListElement>(null);

  const scroll = (direction: 1 | -1) => {
    const el = scrollerRef.current;
    if (!el) return;
    const firstCard = el.firstElementChild;
    const amount = firstCard ? firstCard.clientWidth + 24 : el.clientWidth * 0.6;
    el.scrollBy({ left: direction * amount, behavior: "smooth" });
  };

  return (
    <section className="bg-nv-cream pt-28 pb-12 lg:pt-[76px] lg:pb-16">
      {/* Header row */}
      <div className="flex items-start justify-between gap-6 px-4 lg:px-16">
        <div className="max-w-[480px]">
          <p className="text-[15px] font-bold uppercase leading-[18px] tracking-[0.45px] text-black">
            NV Community
          </p>
          <p className="mt-1 text-[15px] leading-[22px] text-[#75726f]">
            Nos meubles chez vous ! Inspirez-vous et partagez vos photos sur les
            réseaux avec le #nvgallery et en taguant @nv.gallery
          </p>
        </div>

        <div className="hidden shrink-0 items-center gap-2 sm:flex">
          <button
            type="button"
            aria-label="Précédent"
            onClick={() => scroll(-1)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-black/15 text-black transition-opacity hover:opacity-70"
          >
            <ArrowLeftIcon className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="Suivant"
            onClick={() => scroll(1)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-black/15 text-black transition-opacity hover:opacity-70"
          >
            <ArrowRightIcon className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Photo strip — uniform portrait tiles (~238x359 desktop / ~187x282 mobile) */}
      <ul
        ref={scrollerRef}
        className="no-scrollbar mt-20 flex gap-6 overflow-x-auto scroll-smooth px-4 lg:px-16"
      >
        {posts.map((post, i) => (
          <li key={i} className="shrink-0">
            <Link
              href={post.href}
              className="relative block aspect-[317/478] h-[282px] overflow-hidden sm:h-[359px]"
            >
              <Image
                src={post.image}
                alt=""
                fill
                sizes="(max-width: 640px) 187px, 238px"
                className="object-cover"
              />
            </Link>
            <div className="mt-2 flex flex-col gap-0.5">
              <Link
                href={instagramUrl(post.handle)}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-black/70 transition-opacity hover:opacity-80"
              >
                {post.handle}
              </Link>
              <Link
                href={post.href}
                className="w-fit text-xs text-black underline transition-opacity hover:opacity-80"
              >
                Shop the look
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
