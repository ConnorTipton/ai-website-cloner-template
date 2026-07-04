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
  { label: "Sale", href: "/collections/soldes" },
  { label: "New", href: "/collections/new" },
  { label: "Collections", href: "/collections" },
  { label: "Inspiration", href: "/pages/inspiration" },
];

const RIGHT_LINKS = [
  { label: "The Brand", href: "/pages/la-marque" },
  { label: "Our Stores", href: "/pages/nos-adresses" },
  { label: "For Professionals", href: "/pages/espace-pro" },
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
        "fixed inset-x-0 top-0 z-50 transition-colors duration-[280ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
        scrolled
          ? "border-b border-black/10 bg-white text-black"
          : "border-b border-white/20 bg-transparent text-white",
      )}
    >
      {/* Announcement bar */}
      <div
        className={cn(
          "flex h-8 items-center justify-center bg-nv-chartreuse px-4 text-center text-black",
          scrolled && "hidden",
        )}
      >
        <Link
          href="/collections/soldes"
          className="text-[11px] font-medium transition-opacity hover:opacity-70 lg:text-[12px]"
        >
          SALE - Up to -60% - Until 21/07
        </Link>
      </div>

      {/* Nav row */}
      <div className="relative flex h-[62px] items-center justify-between px-4 lg:h-14 lg:px-16">
        {/* Left zone — desktop only (original has no mobile hamburger here) */}
        <div className="hidden items-center gap-7 lg:flex">
          <button
            type="button"
            aria-label="Menu"
            className="flex items-center gap-2 transition-opacity hover:opacity-60"
          >
            <MenuIcon className="h-5 w-5" />
            <span className="text-[15px] font-medium">Shop</span>
          </button>
          <nav className="flex items-center gap-7">
            {LEFT_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-[15px] font-medium transition-opacity hover:opacity-60"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Center logo — flush-left on mobile, centered on desktop */}
        <Link
          href="/"
          aria-label="NV Gallery — Home"
          className="transition-opacity hover:opacity-80 lg:absolute lg:left-1/2 lg:top-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2"
        >
          <LogoWordmark className="h-[14px] w-auto lg:h-[18px]" />
        </Link>

        {/* Right zone */}
        <div className="flex items-center gap-7">
          <nav className="hidden items-center gap-7 lg:flex">
            {RIGHT_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-[15px] font-medium transition-opacity hover:opacity-60"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-5">
            <button
              type="button"
              aria-label="Search"
              className="transition-opacity hover:opacity-60"
            >
              <SearchIcon className="h-5 w-5" />
            </button>
            <button
              type="button"
              aria-label="Wishlist"
              className="hidden transition-opacity hover:opacity-60 lg:block"
            >
              <WishlistIcon className="h-5 w-5" />
            </button>
            <button
              type="button"
              aria-label="Account"
              className="transition-opacity hover:opacity-60"
            >
              <AccountIcon className="h-5 w-5" />
            </button>
            <button
              type="button"
              aria-label="Cart"
              className="transition-opacity hover:opacity-60"
            >
              <CartIcon className="h-5 w-5" />
            </button>
            {/* Mobile menu toggle — rightmost icon (original layout) */}
            <button
              type="button"
              aria-label="Menu"
              className="transition-opacity hover:opacity-60 lg:hidden"
            >
              <MenuIcon className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
