import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";

export function Hero() {
  return (
    <section
      aria-label="Hero"
      className="relative flex min-h-[480px] items-end overflow-hidden bg-ink text-paper md:min-h-[520px] md:items-center"
    >
      <div className="animate-hero-image absolute inset-0">
        <ImagePlaceholder
          slot="hero-main"
          width={2400}
          height={1100}
          dark
          label="Workers in DLK uniforms and PPE on the factory floor"
          className="border-0"
        />
      </div>

      {/* Mobile bottom-up overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 md:hidden"
        style={{
          background:
            "linear-gradient(0deg, rgb(0 0 0 / 0.85) 0%, rgb(0 0 0 / 0.55) 55%, rgb(0 0 0 / 0.15) 100%)",
        }}
      />
      {/* Desktop left-to-right overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden md:block"
        style={{
          background:
            "linear-gradient(90deg, rgb(0 0 0 / 0.85) 0%, rgb(0 0 0 / 0.55) 45%, rgb(0 0 0 / 0) 80%)",
        }}
      />

      <Container className="relative z-10 py-10 md:py-16">
        <div className="max-w-[560px]">
          <p className="animate-hero-eyebrow text-[11px] font-medium uppercase tracking-[0.1em] text-mute-dark">
            The modern industrial standard
          </p>
          <h1 className="animate-hero-title mt-3 font-display text-[28px] font-extrabold uppercase leading-[1.05] tracking-normal text-paper md:text-[44px]">
            AVAILABLE NOW — PRECISION-CRAFTED INDUSTRIAL GEAR &amp; UNIFORMS,
            READY TO DEPLOY.
          </h1>
          <p className="animate-hero-body mt-4 max-w-[65ch] text-base leading-[1.6] text-mute-dark">
            Safety wear, uniforms, footwear and bags made at our factory in
            Abuja and supplied direct to organisations and individuals.
          </p>
          <div className="animate-hero-actions mt-6 flex flex-wrap gap-3">
            <Button href="/shop" variant="light">
              Shop now
            </Button>
            <Button href="/bulk-custom" variant="outline-light">
              Request quote
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
