import { notFound } from "next/navigation";
import { ArrowRight, Package, ShieldCheck, Truck } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Button } from "@/components/ui/Button";
import { TextLink } from "@/components/ui/TextLink";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { Icon } from "@/components/ui/Icon";

const colourTokens = [
  { name: "--ink", varName: "bg-ink", hex: "#111111", role: "Dark bands, primary text" },
  { name: "--ink-2", varName: "bg-ink-2", hex: "#1C1C1C", role: "Raised surface on dark" },
  { name: "--paper", varName: "bg-paper border border-line", hex: "#FFFFFF", role: "Page background" },
  { name: "--fog", varName: "bg-fog border border-line", hex: "#F4F4F4", role: "Product & utility surfaces" },
  { name: "--line", varName: "bg-line", hex: "#E3E3E3", role: "1px borders on light" },
  { name: "--line-dark", varName: "bg-line-dark", hex: "#2E2E2E", role: "1px borders on dark" },
  { name: "--mute", varName: "bg-mute", hex: "#6B6B6B", role: "Secondary text on light" },
  { name: "--mute-dark", varName: "bg-mute-dark", hex: "#A8A8A8", role: "Secondary text on dark" },
  { name: "--brand", varName: "bg-brand", hex: "#D6202A", role: "Red accent on light" },
  { name: "--brand-on-dark", varName: "bg-brand-on-dark", hex: "#FF4B55", role: "Red accent on dark" },
];

export default function StyleguidePage() {
  if (process.env.NODE_ENV === "production") {
    notFound();
  }

  return (
    <main>
      <Section variant="light" className="border-b border-line">
        <Container>
          <p className="text-[11px] font-medium uppercase tracking-[0.1em] text-mute">
            Dev-only reference
          </p>
          <h1 className="mt-2 font-display text-[28px] font-extrabold uppercase leading-[1.05] md:text-[44px]">
            DLK Design System &amp; Primitives
          </h1>
          <p className="mt-3 max-w-[65ch] text-base leading-[1.6] text-mute">
            Monochrome industrial tokens, typography scale, and core UI primitives
            from Source of Truth §4.
          </p>
        </Container>
      </Section>

      <Section variant="light" className="border-b border-line">
        <Container>
          <SectionTitle title="Colour tokens" subtitle="Defined in globals.css" />
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-5 md:gap-6">
            {colourTokens.map((token) => (
              <div key={token.name} className="border border-line p-3">
                <div className={`h-14 w-full ${token.varName}`} />
                <p className="mt-3 text-xs font-semibold">{token.name}</p>
                <p className="text-[11px] text-mute">{token.hex}</p>
                <p className="mt-1 text-xs text-mute">{token.role}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section variant="light" className="border-b border-line">
        <Container>
          <SectionTitle title="Buttons &amp; links (light)" />
          <div className="flex flex-wrap items-center gap-4">
            <Button variant="dark" href="/shop">
              Shop now
            </Button>
            <Button variant="outline-dark" href="/bulk-custom">
              Request a quote
            </Button>
            <TextLink href="/factory">
              Learn more <Icon icon={ArrowRight} size={14} />
            </TextLink>
          </div>
        </Container>
      </Section>

      <Section variant="dark" className="border-b border-line-dark">
        <Container>
          <SectionTitle
            title="Buttons &amp; links (dark)"
            subtitle="Contrast on --ink"
            dark
          />
          <div className="flex flex-wrap items-center gap-4">
            <Button variant="light" href="/shop">
              Shop now
            </Button>
            <Button variant="outline-light" href="/bulk-custom">
              Request quote
            </Button>
            <TextLink href="/factory" dark>
              Learn more <Icon icon={ArrowRight} size={14} />
            </TextLink>
          </div>
        </Container>
      </Section>

      <Section variant="light">
        <Container>
          <SectionTitle title="ImagePlaceholder &amp; Icons" />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="aspect-[4/3]">
              <ImagePlaceholder slot="hero-main" width={2400} height={1100} />
            </div>
            <div className="aspect-[4/3]">
              <ImagePlaceholder
                slot="mfg-floor"
                width={900}
                height={700}
                dark
              />
            </div>
            <div className="flex items-center gap-6 border border-line bg-fog p-6">
              <Icon icon={Package} size={28} />
              <Icon icon={ShieldCheck} size={28} />
              <Icon icon={Truck} size={28} />
            </div>
          </div>
        </Container>
      </Section>
    </main>
  );
}
