import { Container } from "@/components/ui/Container";
import { IconTile } from "@/components/home/IconTile";

const ICON_CATEGORIES = [
  {
    label: "PPE Coveralls",
    href: "/product-category/personal-protective-equipment-ppe/coverall-vests",
    slot: "icon-coverall",
  },
  {
    label: "Tactical Boots",
    href: "/product-category/footwear/boots/desert-boots",
    slot: "icon-boots",
  },
  {
    label: "Safety Vests",
    href: "/product-category/personal-protective-equipment-ppe/coverall-vests",
    slot: "icon-vest",
  },
  {
    label: "Security Uniforms",
    href: "/product-category/garments/service-uniforms/security-uniform",
    slot: "icon-security",
  },
  {
    label: "Medical Wear",
    href: "/product-category/personal-protective-equipment-ppe/medical-wears",
    slot: "icon-medical",
  },
  {
    label: "Heavy-Duty Bags",
    href: "/product-category/bags-2",
    slot: "icon-bag",
  },
  {
    label: "Corporate Shoes",
    href: "/product-category/footwear/shoes-2/cover-shoes",
    slot: "icon-shoe",
  },
  {
    label: "Protective Masks",
    href: "/product-category/face-mask",
    slot: "icon-mask",
  },
];

export function CategoryIconRow() {
  return (
    <section aria-label="Quick categories" className="border-b border-line bg-paper py-8">
      <Container>
        <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 md:grid md:grid-cols-8 md:gap-4 md:overflow-visible md:pb-0">
          {ICON_CATEGORIES.map((item) => (
            <IconTile
              key={item.label}
              label={item.label}
              href={item.href}
              slot={item.slot}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
