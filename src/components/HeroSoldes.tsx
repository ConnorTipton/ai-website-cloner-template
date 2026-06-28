import Image from "next/image";

import { DiscoverButton } from "@/components/DiscoverButton";

export function HeroSoldes() {
  return (
    <section className="relative w-full">
      {/* Mobile: portrait composition box (~392/620); desktop: landscape hero */}
      <div className="relative w-full aspect-[392/620] md:aspect-auto md:h-[min(86vh,56.25vw)]">
        {/* Mobile portrait image (carries the SOLDES headline + -60%) */}
        <Image
          src="/images/FR_-_Slider_Mobile_Soldes_V2.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center md:hidden"
        />
        {/* Desktop landscape image */}
        <Image
          src="/images/FR_-_Slider_Soldes_V2.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="hidden object-cover object-center md:block"
        />

        <DiscoverButton
          href="/collections/soldes"
          className="absolute bottom-10 left-1/2 -translate-x-1/2 md:bottom-14"
        />
      </div>
    </section>
  );
}
