import { Hero } from "@/components/home/Hero";
import { CategoryIconRow } from "@/components/home/CategoryIconRow";
import { PopularCollections } from "@/components/home/PopularCollections";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <CategoryIconRow />
      <PopularCollections />
      <FeaturedProducts />
    </main>
  );
}
