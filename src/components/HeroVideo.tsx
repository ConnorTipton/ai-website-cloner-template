import Link from "next/link";

export function HeroVideo() {
  return (
    <section className="relative w-full overflow-hidden">
      <div className="relative h-[min(86vh,775px)] w-full">
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          className="absolute inset-0 h-full w-full object-cover"
        >
          <source
            src="/videos/hero-desktop.mp4"
            type="video/mp4"
            media="(min-width: 1024px)"
          />
          <source src="/videos/hero-mobile.mp4" type="video/mp4" />
        </video>

        <Link
          href="/collections/new"
          className="absolute bottom-[9%] left-1/2 -translate-x-1/2 text-[14px] leading-none text-white underline underline-offset-4 transition-opacity hover:opacity-80"
        >
          Découvrir
        </Link>
      </div>
    </section>
  );
}
