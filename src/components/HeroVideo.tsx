import { DiscoverButton } from "@/components/DiscoverButton";

export function HeroVideo() {
  return (
    <section className="relative w-full overflow-hidden">
      {/* Mobile: portrait box (~392/620) to match the original; desktop: full-height */}
      <div className="relative w-full aspect-[392/620] md:aspect-auto md:h-[min(86vh,775px)]">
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

        <DiscoverButton
          href="/collections/new"
          className="absolute bottom-10 left-1/2 -translate-x-1/2 md:bottom-14"
        />
      </div>
    </section>
  );
}
