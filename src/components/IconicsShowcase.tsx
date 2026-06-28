"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import type { DiptychCard, IconicProduct } from "@/types";
import { ArrowLeftIcon, ArrowRightIcon } from "@/components/icons";

const editorial: DiptychCard = {
  title: "Les iconiques",
  image: "/images/Categories_Les_Iconiques_-_06.2026_-_Shapes_Speak.jpg",
  href: "/collections/les-iconiques",
  cta: "Découvrir",
};

const products: IconicProduct[] = [
  {
    name: "Blake",
    description: "Canapé 3 places, Beige Tiramisu Bouclé, L222,5",
    image: "/images/PICTURES1_6eef2af3-16d1-4352-8bde-0f106771867f.jpg",
    swatches: ["#cbb89c", "#e9e7e2", "#3f5d45"],
  },
  {
    name: "Temba",
    description: "Table basse, Bois de Frêne Teinte Noyer, L120",
    image: "/images/Q5_2.jpg",
    swatches: ["#6b4a2f", "#262220"],
  },
  {
    name: "Arty",
    description: "Fauteuil, Tweed jaune miami & métal noir",
    image: "/images/2_e36475d1-493f-4f8d-b4c1-016930e40e19.jpg",
    swatches: ["#d8b24a", "#2b2b2b"],
  },
  {
    name: "Maddalena",
    description: "Canapé de jardin 3 places, Vert prairie & métal beige, L216",
    image: "/images/PICTURES1_8b3a6baa-fd2b-4e51-a995-f6e006362759.jpg",
    swatches: ["#5d6b4a", "#cfc6b3"],
  },
  {
    name: "Waffle",
    description: "Fauteuil modulable accoudoir interchangeable, Camel crêpé",
    image: "/images/PICTURES2_c40eb5bd-89c9-4486-8422-b444ee5c6f64.jpg",
    swatches: ["#b07d4f", "#e3d9c6"],
  },
  {
    name: "Powers",
    description: "Lampadaire, Chromé, finition miroir, H152",
    image: "/images/WHITE2_8fdf5e1f-5853-4765-a978-7b9017d908e0.jpg",
    swatches: ["#c8c8cc"],
  },
  {
    name: "Amberta",
    description: "Chaise, Marron intense & métal chromé",
    image: "/images/PICTURES1_bd243926-95d5-47e4-bce1-8dc011de334f.jpg",
    swatches: ["#5a3b2c", "#c8c8cc"],
  },
  {
    name: "Stripes",
    description: "Bureau, Bois noyer, L160",
    image: "/images/3_0883a205-b227-43d0-8e4c-8dd480ee6709.jpg",
    swatches: ["#6b4a2f"],
  },
  {
    name: "Valeria",
    description: "Chaise de bureau, Tweed moucheté marron & métal doré",
    image: "/images/thumbnail_a2240f0b-1c6a-4834-8afe-b31a784cefc4.jpg",
    swatches: ["#6e5642", "#c9a96a"],
  },
  {
    name: "Lithos",
    description: "Ensemble 2 tables gigognes, Blanc effet ciment",
    image: "/images/PICTURES2_1f0d6959-a4a9-4570-9c71-0bf85eb4f9be.jpg",
    swatches: ["#e8e6e1"],
  },
];

export function IconicsShowcase() {
  const [index, setIndex] = useState(0);
  const active = products[index];

  const goPrev = () =>
    setIndex((i) => (i - 1 + products.length) % products.length);
  const goNext = () => setIndex((i) => (i + 1) % products.length);

  return (
    <section className="mt-14 grid grid-cols-1 md:mt-[72px] md:grid-cols-2 md:gap-x-6 md:px-16">
      {/* Left: editorial image card */}
      <Link
        href={editorial.href}
        className="group relative block h-[546px] overflow-hidden md:h-[805px]"
      >
        <Image
          src={editorial.image}
          alt={editorial.title}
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
            {editorial.title}
          </h2>
          {editorial.cta ? (
            <span className="mt-3 inline-flex items-center justify-center rounded-full border border-transparent bg-black/20 px-[13px] py-[11px] text-[15px] font-medium leading-[18px] text-white transition group-hover:bg-black/30">
              {editorial.cta}
            </span>
          ) : null}
        </div>
      </Link>

      {/* Right: product carousel — centered ~422x527 card on desktop, full panel on mobile */}
      <div className="flex h-[546px] items-center justify-center md:h-[805px]">
        <div className="relative flex h-full w-full flex-col bg-nv-panel md:h-[527px] md:max-w-[422px]">
          <div className="px-6 pt-6">
            <p className="text-[11px] uppercase tracking-[0.18em] text-black/50">
              Les iconiques
            </p>
          </div>

          {/* product image */}
          <div className="relative flex flex-1 items-center justify-center px-6">
            <div
              key={`image-${index}`}
              className="relative h-[300px] w-[214px] animate-in fade-in duration-300 md:h-[330px] md:w-[236px]"
            >
              <Image
                src={active.image}
                alt={active.name}
                fill
                sizes="(min-width: 768px) 236px, 214px"
                className="object-contain"
              />
            </div>
          </div>

          {/* bottom: name + description / swatches + arrows */}
          <div className="flex items-end justify-between px-6 pb-6">
            <div
              key={`meta-${index}`}
              className="max-w-[58%] animate-in fade-in duration-300"
            >
              <h3 className="text-[15px] font-semibold leading-tight text-black">
                {active.name}
              </h3>
              <p className="mt-1 text-[13px] leading-snug text-black/60">
                {active.description}
              </p>
            </div>

            <div className="flex flex-col items-end gap-3">
              {active.swatches && active.swatches.length > 0 ? (
                <div
                  key={`swatches-${index}`}
                  className="flex gap-1.5 animate-in fade-in duration-300"
                >
                  {active.swatches.map((hex, i) => (
                    <span
                      key={`${hex}-${i}`}
                      className="h-2.5 w-2.5 rounded-full ring-1 ring-black/10"
                      style={{ backgroundColor: hex }}
                      aria-hidden="true"
                    />
                  ))}
                </div>
              ) : null}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Produit précédent"
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-black/[0.06] text-black transition-colors hover:bg-black/10"
                >
                  <ArrowLeftIcon className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Produit suivant"
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-black/[0.06] text-black transition-colors hover:bg-black/10"
                >
                  <ArrowRightIcon className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
