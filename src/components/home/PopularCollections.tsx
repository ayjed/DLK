import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { CollectionTile } from "@/components/home/CollectionTile";

const POPULAR_COLLECTIONS = [
  {
    title: "Peak Picks",
    caption: "View collection",
    href: "/collections/peak-picks",
    slot: "col-peak-picks",
  },
  {
    title: "Top Sellers",
    caption: "View collection",
    href: "/collections/top-sellers",
    slot: "col-top-sellers",
  },
  {
    title: "Industrial PPE",
    caption: "View collection",
    href: "/product-category/personal-protective-equipment-ppe",
    slot: "col-industrial-ppe",
  },
  {
    title: "Service Uniforms",
    caption: "View collection",
    href: "/product-category/garments/service-uniforms",
    slot: "col-service-uniforms",
  },
];

export function PopularCollections() {
  return (
    <Section variant="light">
      <Container>
        <SectionTitle title="Popular collections" />
        <div className="grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-4">
          {POPULAR_COLLECTIONS.map((col) => (
            <CollectionTile
              key={col.title}
              title={col.title}
              caption={col.caption}
              href={col.href}
              slot={col.slot}
            />
          ))}
        </div>
      </Container>
    </Section>
  );
}
