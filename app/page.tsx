import { CategoryGrid } from "@/components/home/category-grid";
import { FeaturedStudios } from "@/components/home/featured-studios";
import { HeroSlider } from "@/components/home/hero-slider";
import { HostGuarantee } from "@/components/home/host-guarantee";
import { HowItWorks } from "@/components/home/how-it-works";

export default function Home() {
  return (
    <>
      <HeroSlider />
      <CategoryGrid />
      <FeaturedStudios />
      <HowItWorks />
      <HostGuarantee />
    </>
  );
}
