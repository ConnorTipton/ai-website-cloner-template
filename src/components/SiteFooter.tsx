"use client";

import { useState } from "react";
import Link from "next/link";

import {
  FacebookIcon,
  InstagramIcon,
  LinkedinIcon,
  LogoWordmark,
  PinterestIcon,
  Value0Icon,
  Value1Icon,
  Value2Icon,
  Value3Icon,
  ChevronDownIcon,
  VisaIcon,
  MastercardIcon,
  AmexIcon,
  PaypalIcon,
  ApplePayIcon,
} from "@/components/icons";
import { cn } from "@/lib/utils";
import type { FooterColumn } from "@/types";

type IconComponent = (props: React.SVGProps<SVGSVGElement>) => React.JSX.Element;

const VALUES: { Icon: IconComponent; title: string; subtitle: string }[] = [
  {
    Icon: Value0Icon,
    title: "Fast delivery",
    subtitle: "In 5 to 8 business days*",
  },
  {
    Icon: Value1Icon,
    title: "Customer service",
    subtitle: "Contact us easily",
  },
  {
    Icon: Value2Icon,
    title: "Secure payment",
    subtitle: "3 or 4 interest-free installments with Alma",
  },
  {
    Icon: Value3Icon,
    title: "Easy returns",
    subtitle: "14 days to change your mind",
  },
];

const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: "NV Gallery",
    links: [
      { label: "Our story", href: "/pages/la-marque" },
      { label: "Commitments", href: "/pages/nos-engagements" },
      { label: "Our shops", href: "/pages/nos-adresses" },
      { label: "NV DESIGN RDV", href: "/pages/rdv-nv-design" },
      { label: "The Magazine", href: "/blogs/magazine" },
      { label: "NV Stories", href: "/blogs/nv-stories" },
      { label: "Site map", href: "/pages/html-sitemap" },
      { label: "Accessibility: audit in progress", href: "#" },
    ],
  },
  {
    title: "Need help?",
    links: [
      { label: "Help & Contact", href: "/pages/aide-contact" },
      { label: "My account", href: "#" },
      { label: "Track my order", href: "#" },
      { label: "Delivery and returns", href: "/pages/aide-contact" },
      {
        label: "Terms and conditions of sale",
        href: "/pages/conditions-generales-de-ventes",
      },
      {
        label: "Privacy Policy",
        href: "/pages/politique-de-protection-des-donnees-personnelles",
      },
      { label: "Your cookie preferences", href: "#" },
    ],
  },
];

const SOCIALS: { Icon: IconComponent; label: string; href: string }[] = [
  {
    Icon: InstagramIcon,
    label: "Instagram",
    href: "https://www.instagram.com/nvgallery/",
  },
  {
    Icon: FacebookIcon,
    label: "Facebook",
    href: "https://www.facebook.com/nvgallery",
  },
  {
    Icon: PinterestIcon,
    label: "Pinterest",
    href: "https://www.pinterest.fr/nvgallery/",
  },
  {
    Icon: LinkedinIcon,
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/nv-gallery/",
  },
];

const PAYMENTS: IconComponent[] = [
  VisaIcon,
  MastercardIcon,
  AmexIcon,
  PaypalIcon,
  ApplePayIcon,
];

function SocialList({ variant }: { variant: "row" | "column" }) {
  if (variant === "row") {
    return (
      <div className="flex items-center gap-4">
        {SOCIALS.map(({ Icon, label, href }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noreferrer"
            aria-label={label}
            className="text-black transition-opacity hover:opacity-60"
          >
            <Icon className="h-5 w-5" />
          </a>
        ))}
      </div>
    );
  }
  return (
    <ul className="flex flex-col gap-3">
      {SOCIALS.map(({ Icon, label, href }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2.5 text-[15px] text-black transition-opacity hover:opacity-60"
          >
            <Icon className="h-5 w-5 shrink-0" />
            {label}
          </a>
        </li>
      ))}
    </ul>
  );
}

export function SiteFooter() {
  const [openCol, setOpenCol] = useState<string | null>(null);

  return (
    <footer className="bg-nv-cream text-black">
      {/* Values / reassurance bar */}
      <div className="border-b border-[#f1e6da] px-4 md:px-16">
        <div className="grid grid-cols-2 gap-6 py-7 md:grid-cols-4">
          {VALUES.map(({ Icon, title, subtitle }) => (
            <div key={title} className="flex flex-col items-start gap-4">
              <Icon className="h-5 w-5 shrink-0 text-black" />
              <div className="flex flex-col">
                <span className="font-[family-name:var(--font-display)] text-[20px] font-medium leading-[24px] tracking-[-0.2px]">
                  {title}
                </span>
                <span className="mt-2 text-[14px] leading-[18px] text-[#7c7c7c]">
                  {subtitle}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="px-4 md:px-16">
        {/* Main footer grid: wide newsletter + right-aligned link columns */}
        <div className="grid grid-cols-1 gap-10 pt-8 pb-5 md:grid-cols-[repeat(24,minmax(0,1fr))] md:gap-x-6 md:gap-y-0">
          {/* Newsletter */}
          <div className="md:col-span-8">
            <h3 className="text-[15px] font-medium leading-[22px]">Newsletter</h3>
            <p className="mt-3 text-[14px] leading-[18px] text-black">
              Sign up for our newsletter to stay informed about the latest
              design trends and get early access to our new products and
              discounts.
            </p>
            <form className="mt-4">
              <input
                type="email"
                name="email"
                placeholder="E-mail"
                className="w-full rounded-[6px] border border-[#ebebeb] bg-white px-3 py-3.5 text-[14px] outline-none placeholder:text-black/50"
              />
              <button
                type="submit"
                className="mt-2 w-full rounded-[6px] border border-transparent bg-black px-6 py-3.5 text-[14px] text-white transition-opacity hover:opacity-90"
              >
                Subscribe
              </button>
            </form>
            <p className="mt-3 text-[11px] text-black/45">
              By registering, you agree to receive NV GALLERY news by email
              and our{" "}
              <Link href="#" className="underline">
                Privacy Policy
              </Link>
              .
            </p>
            {/* Mobile: socials directly under the newsletter */}
            <div className="mt-8 md:hidden">
              <h3 className="mb-4 text-[15px] font-medium leading-[22px]">
                Follow us
              </h3>
              <SocialList variant="row" />
            </div>
          </div>

          {/* Right group: link columns (accordion on mobile) + socials (desktop) */}
          <div className="flex flex-col md:col-span-12 md:col-start-13 md:grid md:grid-cols-3 md:gap-6">
            {FOOTER_COLUMNS.map((column) => {
              const isOpen = openCol === column.title;
              return (
                <div
                  key={column.title}
                  className="border-b border-[#f1e6da] py-4 md:border-0 md:py-0"
                >
                  <button
                    type="button"
                    onClick={() => setOpenCol(isOpen ? null : column.title)}
                    className="flex w-full items-center justify-between md:pointer-events-none md:mb-4"
                  >
                    <h3 className="text-[15px] font-medium leading-[22px]">
                      {column.title}
                    </h3>
                    <ChevronDownIcon
                      className={cn(
                        "h-4 w-4 transition-transform md:hidden",
                        isOpen && "rotate-180",
                      )}
                    />
                  </button>
                  <ul
                    className={cn(
                      "flex-col gap-2.5 pt-3 md:flex md:pt-0",
                      isOpen ? "flex" : "hidden",
                    )}
                  >
                    {column.links.map((link) => (
                      <li key={link.label}>
                        <Link
                          href={link.href}
                          className="text-[13px] text-black/70 transition-colors hover:text-black"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}

            {/* Follow us — desktop column */}
            <div className="hidden md:block">
              <h3 className="mb-4 text-[15px] font-medium leading-[22px]">
                Follow us
              </h3>
              <SocialList variant="column" />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar — row 1: payment logos */}
      <div className="px-4 md:px-16">
        <div className="flex flex-wrap items-center justify-center gap-4 py-6 text-[#938f8a]">
          {PAYMENTS.map((Payment, i) => (
            <Payment key={i} className="h-4 w-auto" />
          ))}
        </div>
      </div>

      {/* Bottom bar — row 2: logo + copyright */}
      <div className="border-t border-[#f1e6da] px-4 md:px-16">
        <div className="flex flex-col gap-4 py-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <Link href="/" aria-label="NV Gallery" className="inline-flex">
              <LogoWordmark className="h-4 w-auto text-black" />
            </Link>
            <p className="text-[10px] text-[#7c7c7c]">2026 © NV Gallery</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
