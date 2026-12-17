import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { CategoryStack } from "@/components/home/CategoryStack";
import { ManufacturingBanner } from "@/components/home/ManufacturingBanner";


export const metadata: Metadata = pageMetadata(
  "DLK Clothing Signatures Limited | Industrial Gear, PPE & Uniforms",
  "Garment, PPE, shoe and outsole manufacturing company in Lugbe, Abuja. Factory-direct bulk and retail supply.",
  "/",
);

export default function HomePage() {
  return (
    <main>
      <Hero />
      <CategoryStack />
      <ManufacturingBanner />
    </main>
  );
}
