import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";

export function ManufacturingBanner() {
  return (
    <>
      <section id="manufacturing" aria-labelledby="home-manufacturing-title" className="scroll-mt-28 bg-[#eee7dd] text-ink">
        <Container className="grid gap-0 py-10 md:grid-cols-2 md:py-24">
          <div className="home-photo-wipe min-h-[280px] overflow-hidden bg-ink-2 md:min-h-[450px]">
            <div className="home-factory-photo relative h-full min-h-[inherit] w-full">
              <ImagePlaceholder slot="mfg-detail" width={1200} height={900} dark className="border-0" />
            </div>
          </div>

          <div className="home-section-reveal flex flex-col items-start justify-center border border-[#cdbfac] border-t-0 bg-[#f8f4ed] p-7 md:border-l-0 md:border-t md:p-[clamp(2rem,5vw,5rem)]">
            <h2 id="home-manufacturing-title" className="max-w-[10ch] font-display text-[clamp(2.35rem,5vw,5.5rem)] font-extrabold leading-[0.93] tracking-[-0.06em]">
              Made to your specification.
            </h2>
            <p className="mt-5 max-w-[40ch] text-base leading-relaxed text-mute md:text-lg">
              Custom uniforms and workwear, made in Abuja with your choice of
              sizes, colours, embroidery or printing.
            </p>
            <Button href="/factory" variant="outline-dark" className="mt-8 gap-2">
              Explore our factory <ArrowUpRight aria-hidden="true" size={16} />
            </Button>
          </div>
        </Container>
      </section>

      <section aria-labelledby="home-enquiry-title" className="border-y border-[#cdbfac] bg-[#e6d1b8] text-ink">
        <Container className="home-section-reveal flex flex-wrap items-end justify-between gap-6 py-10 md:py-16">
          <div>
            <h2 id="home-enquiry-title" className="font-display text-[clamp(2rem,5.2vw,4.6rem)] font-extrabold leading-none tracking-[-0.055em]">
              Equip your team.
            </h2>
            <p className="mt-3 max-w-[48ch] text-sm leading-relaxed md:text-base">
              Tell us what you need, how many and when. Our Abuja team will help you plan your order.
            </p>
          </div>
          <Button href="/bulk-custom" variant="dark" className="gap-2">
            Request a quote <ArrowUpRight aria-hidden="true" size={16} />
          </Button>
        </Container>
      </section>
    </>
  );
}
