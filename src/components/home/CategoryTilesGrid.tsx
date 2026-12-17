import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { CollectionTile } from "@/components/home/CollectionTile";

const CATEGORY_TILES = [
  {
    title: "Footwear & Boots",
    caption: "Shop collection",
    href: "/product-category/footwear",
    slot: "tile-footwear",
    accentCaption: true,
  },
  {
    title: "Personal Protective Equipment",
    caption: "",
    href: "/product-category/personal-protective-equipment-ppe",
    slot: "tile-ppe",
    accentCaption: false,
  },
  {
    title: "Service & Security Uniforms",
    caption: "",
    href: "/product-category/garments/service-uniforms",
    slot: "tile-uniforms",
    accentCaption: false,
  },
  {
    title: "Bags & Accessories",
    caption: "",
    href: "/product-category/bags-2",
    slot: "tile-bags",
    accentCaption: false,
  },
];

export function CategoryTilesGrid() {
  return (
    <Section variant="light">
      <Container>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
          {CATEGORY_TILES.map((tile) => (
            <CollectionTile
              key={tile.title}
              title={tile.title}
              caption={tile.caption}
              href={tile.href}
              slot={tile.slot}
              width={1400}
              height={610}
              aspectClass="aspect-[16/7]"
              accentCaption={tile.accentCaption}
            />
          ))}
        </div>
      </Container>
    </Section>
  );
}
