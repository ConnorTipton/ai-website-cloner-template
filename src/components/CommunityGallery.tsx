"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeftIcon, ArrowRightIcon } from "@/components/icons";
import { cn } from "@/lib/utils";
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

// Per-card aspect ratios to mimic the mixed portrait/landscape strip while
// keeping every photo on the same baseline height.
const aspects = [
  "aspect-[5/4]",
  "aspect-[3/4]",
  "aspect-[5/4]",
  "aspect-[3/4]",
  "aspect-[2/3]",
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
    const amount = firstCard ? firstCard.clientWidth + 12 : el.clientWidth * 0.6;
    el.scrollBy({ left: direction * amount, behavior: "smooth" });
  };

  return (
    <section className="bg-background py-10">
      {/* Header row */}
      <div className="flex items-start justify-between gap-6 px-7">
        <div className="max-w-[440px]">
          <p className="text-xs font-bold uppercase tracking-[0.1em] text-black">
            NV Community
          </p>
          <p className="mt-2 text-[13px] leading-relaxed text-black/70">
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

      {/* Photo strip */}
      <ul
        ref={scrollerRef}
        className="no-scrollbar mt-6 flex gap-3 overflow-x-auto scroll-smooth px-7"
      >
        {posts.map((post, i) => (
          <li key={i} className="shrink-0">
            <Link
              href={post.href}
              className={cn(
                "relative block h-[240px] overflow-hidden sm:h-[300px]",
                aspects[i],
              )}
            >
              <Image
                src={post.image}
                alt=""
                fill
                sizes="(max-width: 640px) 60vw, 320px"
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
