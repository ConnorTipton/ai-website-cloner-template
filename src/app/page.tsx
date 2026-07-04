import { SiteHeader } from "@/components/SiteHeader";
import { HeroSoldes } from "@/components/HeroSoldes";
import { HeroVideo } from "@/components/HeroVideo";
import { CategorySlider } from "@/components/CategorySlider";
import { BrandStatement } from "@/components/BrandStatement";
import { DiptychEditorial } from "@/components/DiptychEditorial";
import { IconicsShowcase } from "@/components/IconicsShowcase";
import { ServiceColumns } from "@/components/ServiceColumns";
import { SiteFooter } from "@/components/SiteFooter";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <HeroSoldes />
        <HeroVideo />
        <CategorySlider />
        <BrandStatement />
        <DiptychEditorial />
        <IconicsShowcase />
        <div className="mt-8 md:mt-[72px]">
          <div className="h-px w-full bg-nv-line" />
        </div>
        <ServiceColumns />
      </main>
      <SiteFooter />
    </>
  );
}
