import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";

export function Hero() {
  return (
    <section aria-labelledby="home-title" className="home-hero relative isolate flex min-h-[min(720px,88svh)] flex-col justify-end overflow-hidden bg-ink text-paper">
      <div className="home-hero-track absolute inset-0 -z-20">
        <div className="home-hero-image absolute inset-0">
          <ImagePlaceholder
            slot="hero-main"
            width={2400}
            height={1100}
            dark
            label="Restored view of workers on the DLK factory floor"
            className="border-0"
          />
        </div>
      </div>
      <div aria-hidden="true" className="home-hero-shade absolute inset-0 -z-10" />

      <Container className="pb-16 pt-36 md:pb-20 md:pt-44">
        <p className="home-intro flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em]">
          <span aria-hidden="true" className="home-marker h-px w-9 bg-brand-on-dark" />
          Made in Abuja, Nigeria
        </p>
        <h1
          id="home-title"
          className="mt-5 font-display text-[clamp(2.6rem,8vw,7.5rem)] font-extrabold leading-[0.9] tracking-[-0.055em]"
        >
          <span className="home-title-line"><span>Workwear,</span></span>
          <span className="home-title-line"><span>safety gear</span></span>
          <span className="home-title-line text-[#f8c899]"><span>&amp; uniforms.</span></span>
        </h1>
        <p className="home-intro home-intro-description mt-6 max-w-[32ch] text-base leading-relaxed text-white/85 md:text-lg">
          Factory-direct supply for businesses, teams and individuals.
        </p>
        <div className="home-intro home-intro-actions mt-7 flex flex-wrap gap-3">
          <Button href="/shop" variant="light" className="gap-2">
            Browse products <ArrowUpRight aria-hidden="true" size={16} />
          </Button>
          <Button href="/bulk-custom" variant="outline-light">
            Request quote
          </Button>
        </div>
      </Container>

      <Container className="home-intro home-intro-actions pb-5">
        <div className="flex justify-end border-t border-white/30 pt-4">
          <a
            href="#product-categories"
            className="flex items-center gap-2 px-1 py-1 text-xs font-semibold uppercase tracking-[0.14em] focus-visible:outline-2 focus-visible:outline-brand-on-dark"
          >
            Explore the range <ArrowDown aria-hidden="true" size={15} />
          </a>
        </div>
      </Container>
    </section>
  );
}
