import Link from "next/link";
import { Package, ShoppingBag, Wrench } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Icon } from "@/components/ui/Icon";

const SUPPLY_ITEMS = [
  {
    title: "Shop online",
    description:
      "Browse the full catalogue of PPE, uniforms, footwear and bags.",
    href: "/shop",
    icon: ShoppingBag,
  },
  {
    title: "Custom manufacturing",
    description:
      "Made to your requirements, with logo embroidery or printing, colours and sizes.",
    href: "/bulk-custom",
    icon: Wrench,
  },
  {
    title: "Bulk and corporate orders",
    description:
      "Supply for organisations, schools, security firms and hotels. Send us your quantities for a quote.",
    href: "/bulk-custom",
    icon: Package,
  },
];

export function SupplyColumns() {
  return (
    <Section variant="light" className="border-t border-line">
      <Container>
        <SectionTitle title="Bulk, custom & retail supply" />
        <div className="grid grid-cols-1 divide-y divide-line md:grid-cols-3 md:divide-x md:divide-y-0">
          {SUPPLY_ITEMS.map((item, idx) => (
            <Link
              key={item.title}
              href={item.href}
              className={`group block py-6 focus-visible:outline-2 focus-visible:outline-brand md:py-2 ${
                idx === 0
                  ? "md:pr-8"
                  : idx === 1
                    ? "md:px-8"
                    : "md:pl-8"
              }`}
            >
              <Icon icon={item.icon} size={28} strokeWidth={1.5} />
              <h3 className="mt-4 font-display text-[13px] font-bold uppercase tracking-[0.12em] text-ink group-hover:text-brand">
                {item.title}
              </h3>
              <p className="mt-2 max-w-[40ch] text-sm leading-relaxed text-mute">
                {item.description}
              </p>
            </Link>
          ))}
        </div>
      </Container>
    </Section>
  );
}
