"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import {
  MenuIcon,
  SearchIcon,
  WishlistIcon,
  AccountIcon,
  CartIcon,
  LogoWordmark,
} from "@/components/icons";

const LEFT_LINKS = [
  { label: "Soldes", href: "/collections/soldes" },
  { label: "New", href: "/collections/new" },
  { label: "Collections", href: "/collections" },
  { label: "Inspiration", href: "/pages/inspiration" },
];

const RIGHT_LINKS = [
  { label: "La Marque", href: "/pages/la-marque" },
  { label: "Nos adresses", href: "/pages/nos-adresses" },
  { label: "Espace pro", href: "/pages/espace-pro" },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        scrolled
          ? "border-b border-black/10 bg-white text-black"
          : "bg-transparent text-white",
      )}
    >
      {/* Announcement bar */}
      <div
        className={cn(
          "flex h-8 items-center justify-center bg-nv-chartreuse px-4 text-center text-black",
          scrolled && "hidden",
        )}
      >
        <p className="text-[11px] font-medium lg:text-[12px]">
          SOLDES - Jusqu&apos;à -60% - Jusqu&apos;au 21/07
        </p>
      </div>

      {/* Nav row */}
      <div className="relative flex h-14 items-center justify-between px-4 lg:px-7">
        {/* Left zone */}
        <div className="flex items-center gap-7">
          <button
            type="button"
            aria-label="Menu"
            className="flex items-center gap-2 transition hover:opacity-60"
          >
            <MenuIcon className="h-5 w-5" />
            <span className="hidden text-[15px] font-medium lg:inline">Shop</span>
          </button>
          <nav className="hidden items-center gap-7 lg:flex">
            {LEFT_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-[15px] font-medium transition hover:opacity-60"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Center logo */}
        <Link
          href="/"
          aria-label="NV Gallery — Accueil"
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 transition hover:opacity-80"
        >
          <LogoWordmark className="h-[22px] w-auto" />
        </Link>

        {/* Right zone */}
        <div className="flex items-center gap-7">
          <nav className="hidden items-center gap-7 lg:flex">
            {RIGHT_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-[15px] font-medium transition hover:opacity-60"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-5">
            <button
              type="button"
              aria-label="Recherche"
              className="transition hover:opacity-60"
            >
              <SearchIcon className="h-5 w-5" />
            </button>
            <button
              type="button"
              aria-label="Liste de souhaits"
              className="hidden transition hover:opacity-60 lg:block"
            >
              <WishlistIcon className="h-5 w-5" />
            </button>
            <button
              type="button"
              aria-label="Compte"
              className="transition hover:opacity-60"
            >
              <AccountIcon className="h-5 w-5" />
            </button>
            <button
              type="button"
              aria-label="Panier"
              className="transition hover:opacity-60"
            >
              <CartIcon className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
