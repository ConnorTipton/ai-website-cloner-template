import Link from "next/link";

import { cn } from "@/lib/utils";

export function BrandStatement() {
  return (
    <section className="bg-background px-4 pt-14 pb-0 md:pt-[72px]">
      <div className="mx-auto max-w-[980px] text-center">
        <p
          className={cn(
            "font-display font-normal text-black",
            "text-[32px] leading-[36px] tracking-[-0.32px]",
            "md:text-[40px] md:leading-[52px] md:tracking-[-0.4px]",
          )}
        >
          NV GALLERY crée des pièces uniques, inspirées de la mode et de
          l’architecture, où lignes, matières et détails s’unissent pour
          exprimer toute leur personnalité.
        </p>
        <Link
          href="/pages/la-marque"
          className="mt-6 inline-block text-[15px] font-medium leading-[22px] text-[#7c7c7c] underline decoration-[#d9d9d9] underline-offset-4 transition-opacity hover:opacity-70"
        >
          Découvrir la Marque
        </Link>
      </div>
    </section>
  );
}
