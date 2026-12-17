import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { CategoryIconRow } from "@/components/home/CategoryIconRow";
import { PopularCollections } from "@/components/home/PopularCollections";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { ManufacturingBanner } from "@/components/home/ManufacturingBanner";
import { FacilitiesGrid } from "@/components/home/FacilitiesGrid";
import { AppBanner } from "@/components/home/AppBanner";
import { CategoryTilesGrid } from "@/components/home/CategoryTilesGrid";
import { SupplyColumns } from "@/components/home/SupplyColumns";
import { buildOrganizationJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "DLK Clothing Signatures Limited | Industrial Gear, PPE & Uniforms",
  description:
    "Garment, PPE, shoe and outsole manufacturing company in Lugbe, Abuja. Factory-direct bulk and retail supply.",
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  const jsonLd = buildOrganizationJsonLd();

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero />
      <CategoryIconRow />
      <PopularCollections />
      <FeaturedProducts />
      <ManufacturingBanner />
      <FacilitiesGrid />
      <AppBanner />
      <CategoryTilesGrid />
      <SupplyColumns />
    </main>
  );
}
