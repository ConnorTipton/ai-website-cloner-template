import Link from "next/link";

import { cn } from "@/lib/utils";

export function BrandStatement() {
  return (
    <section className="bg-background px-6 pt-16 pb-14">
      <div className="mx-auto max-w-[980px] text-center">
        <p
          className={cn(
            "font-display font-normal text-black",
            "text-[28px] leading-[36px] tracking-[-0.4px]",
            "md:text-[40px] md:leading-[52px]",
          )}
        >
          NV GALLERY crée des pièces uniques, inspirées de la mode et de
          l&apos;architecture, où lignes, matières et détails s&apos;unissent
          pour exprimer toute leur personnalité.
        </p>
        <Link
          href="/pages/la-marque"
          className="mt-6 inline-block text-[13px] font-medium tracking-[0.2px] text-black underline underline-offset-4 transition-opacity hover:opacity-70"
        >
          Découvrir la Marque
        </Link>
      </div>
    </section>
  );
}
