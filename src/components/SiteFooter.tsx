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
} from "@/components/icons";
import type { FooterColumn } from "@/types";

type IconComponent = (props: React.SVGProps<SVGSVGElement>) => React.JSX.Element;

const VALUES: { Icon: IconComponent; title: string; subtitle: string }[] = [
  {
    Icon: Value0Icon,
    title: "Livraison rapide",
    subtitle: "En 5 à 8 jours ouvrables*",
  },
  {
    Icon: Value1Icon,
    title: "Service client",
    subtitle: "Vous contacter facilement",
  },
  {
    Icon: Value2Icon,
    title: "Paiement sécurisé",
    subtitle: "Vos paiements sont 100% sécurisés",
  },
  {
    Icon: Value3Icon,
    title: "Retour facile",
    subtitle: "Vous pouvez changer d'avis",
  },
];

const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: "NV Gallery",
    links: [
      { label: "Notre histoire", href: "/pages/la-marque" },
      { label: "Engagements", href: "/pages/nos-engagements" },
      { label: "Nos boutiques", href: "/pages/nos-adresses" },
      { label: "RDV NV DESIGN", href: "/pages/rdv-nv-design" },
      { label: "The Magazine", href: "/blogs/magazine" },
      { label: "NV Stories", href: "/blogs/nv-stories" },
      { label: "Plan du site", href: "/pages/html-sitemap" },
      { label: "Accessibilité : audit en cours", href: "#" },
    ],
  },
  {
    title: "Besoin d'aide ?",
    links: [
      { label: "Aide & Contact", href: "/pages/aide-contact" },
      { label: "Mon compte", href: "#" },
      { label: "Suivre ma commande", href: "#" },
      { label: "Livraison et retour", href: "/pages/aide-contact" },
      {
        label: "CGV & informations légales",
        href: "/pages/conditions-generales-de-ventes",
      },
      {
        label: "Politique de confidentialité",
        href: "/pages/politique-de-protection-des-donnees-personnelles",
      },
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

const PAYMENTS = ["VISA", "Mastercard", "AMEX", "Alma", "Apple Pay"];

export function SiteFooter() {
  return (
    <footer className="bg-background text-black">
      <div className="px-5 md:px-7">
        {/* Values bar */}
        <div className="grid grid-cols-2 gap-6 border-y border-black/10 py-7 md:grid-cols-4">
          {VALUES.map(({ Icon, title, subtitle }) => (
            <div key={title} className="flex items-center gap-3">
              <Icon className="h-[22px] w-[22px] shrink-0 text-black" />
              <div className="flex flex-col">
                <span className="text-[14px] font-semibold leading-tight">
                  {title}
                </span>
                <span className="text-[12px] leading-tight text-black/55">
                  {subtitle}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Main footer grid */}
        <div className="grid grid-cols-1 gap-10 py-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          {/* Column A — Newsletter */}
          <div className="md:max-w-[360px]">
            <h3 className="text-[14px] font-bold">Newsletter</h3>
            <p className="mt-3 text-[13px] leading-[1.5] text-black/70">
              Inscrivez-vous à notre newsletter pour rester informé·e des
              dernières tendances en matière de design et accéder en
              avant-première à nos nouveautés et remises.
            </p>
            <form className="mt-4">
              <input
                type="email"
                name="email"
                placeholder="Email"
                className="w-full border border-black/15 bg-transparent px-3 py-3 text-[13px] outline-none placeholder:text-black/50"
              />
              <button
                type="submit"
                className="mt-2 w-full bg-black px-6 py-3 text-[13px] text-white transition-opacity hover:opacity-90"
              >
                {"S'abonner"}
              </button>
            </form>
            <p className="mt-3 text-[11px] text-black/45">
              En vous inscrivant, vous acceptez notre politique de
              confidentialité.
            </p>
          </div>

          {/* Columns B & C — link lists */}
          {FOOTER_COLUMNS.map((column) => (
            <div key={column.title}>
              <h3 className="text-[14px] font-bold">{column.title}</h3>
              <ul className="mt-4 flex flex-col gap-2.5">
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
          ))}

          {/* Column D — Suivez-nous */}
          <div>
            <h3 className="text-[14px] font-bold">Suivez-nous</h3>
            <div className="mt-4 flex items-center gap-4">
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
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-4 border-t border-black/10 py-5 md:flex-row md:items-center md:justify-between">
          <Link href="/" aria-label="NV Gallery" className="inline-flex">
            <LogoWordmark className="h-4 w-auto text-black" />
          </Link>
          <div className="flex flex-wrap items-center gap-2">
            {PAYMENTS.map((payment) => (
              <span
                key={payment}
                className="rounded border border-black/10 px-1.5 py-0.5 text-[10px] text-black/60"
              >
                {payment}
              </span>
            ))}
          </div>
          <span className="text-[12px] text-black/70">France / EUR €</span>
        </div>
      </div>
    </footer>
  );
}
