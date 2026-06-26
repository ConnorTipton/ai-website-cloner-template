import Image from "next/image";
import Link from "next/link";

import { cn } from "@/lib/utils";

export function HeroSoldes() {
  return (
    <section className="relative w-full">
      <div
        className={cn(
          "relative w-full",
          "h-[min(86vh,56.25vw)] min-h-[60vh] md:min-h-0",
        )}
      >
        <Image
          src="/images/FR_-_Slider_Soldes_V2.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />

        <Link
          href="/collections/soldes"
          className={cn(
            "absolute bottom-[8%] left-1/2 -translate-x-1/2",
            "text-sm font-normal tracking-wide text-white",
            "underline decoration-1 underline-offset-4",
            "transition-opacity hover:opacity-80",
          )}
        >
          Découvrir
        </Link>
      </div>
    </section>
  );
}
