import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { ManufacturingBanner } from "@/components/home/ManufacturingBanner";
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
      <FeaturedProducts />
      <ManufacturingBanner />
    </main>
  );
}
