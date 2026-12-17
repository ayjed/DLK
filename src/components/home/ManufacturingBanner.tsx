import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";

export function ManufacturingBanner() {
  return (
    <>
      <section id="manufacturing" aria-labelledby="home-manufacturing-title" className="manufacture-section scroll-mt-28 bg-[#eee7dd] text-ink">
        <Container className="manufacture-layout grid items-center gap-10 py-16 md:grid-cols-[1.1fr_.9fr] md:gap-12 md:py-28">
          <div className="manufacture-gallery">
            <div className="manufacture-primary">
              <ImagePlaceholder slot="mfg-detail" width={1200} height={900} dark className="border-0" />
            </div>
            <div className="manufacture-secondary">
              <ImagePlaceholder slot="mfg-floor" width={720} height={540} dark className="border-0" />
            </div>
          </div>
          <div className="manufacture-copy">
            <p className="manufacture-kicker mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#6c533b]">
              <span className="h-px w-10 bg-current" aria-hidden="true" /> Custom manufacturing
            </p>
            <h2 id="home-manufacturing-title" className="manufacture-title font-display text-[clamp(2.7rem,5.5vw,6rem)] font-extrabold leading-[0.94] tracking-[-0.055em]">
              <span><span>Made to your</span></span>
              <span><span>specification.</span></span>
            </h2>
            <p className="manufacture-detail mt-6 max-w-[37ch] text-base leading-relaxed text-mute md:text-lg">
              Custom uniforms and workwear, made in Abuja with your choice of sizes, colours, embroidery or printing.
            </p>
            <div className="manufacture-action mt-8">
              <Button href="/factory" variant="outline-dark" className="gap-2">
                Explore our factory <ArrowUpRight aria-hidden="true" size={16} />
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <section aria-labelledby="home-enquiry-title" className="enquiry-scene relative isolate overflow-hidden bg-[#211b16] text-white">
        <div className="enquiry-image absolute inset-0 -z-20">
          <ImagePlaceholder slot="facility-factory" width={1672} height={941} sizes="100vw" dark className="border-0" />
        </div>
        <div className="enquiry-shade absolute inset-0 -z-10" aria-hidden="true" />
        <Container className="relative flex min-h-[420px] flex-col justify-center py-16 md:min-h-[540px] md:py-24">
          <div className="enquiry-content max-w-[650px]">
            <h2 id="home-enquiry-title" className="enquiry-title font-display text-[clamp(3rem,7vw,6.8rem)] font-extrabold leading-[0.92] tracking-[-0.055em]">
              <span><span>Outfit your</span></span>
              <span><span>entire team.</span></span>
            </h2>
            <p className="enquiry-detail mt-6 max-w-[42ch] text-base leading-relaxed text-white/85 md:text-lg">
              Tell us what you need, the quantities and your specifications. Our team will help you plan your order.
            </p>
            <div className="enquiry-action mt-8">
              <Button href="/bulk-custom" variant="light" className="gap-3">
                Request a quote <ArrowUpRight aria-hidden="true" size={16} />
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
