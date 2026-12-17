import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";

export function ManufacturingBanner() {
  return (
    <section aria-label="Manufacturing" className="bg-ink text-paper">
      <Container className="py-10 md:py-12">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="grid grid-cols-2 gap-3">
            <div className="aspect-[9/7] w-full">
              <ImagePlaceholder
                slot="mfg-floor"
                width={900}
                height={700}
                dark
                label="Workers at sewing line"
              />
            </div>
            <div className="aspect-[9/7] w-full">
              <ImagePlaceholder
                slot="mfg-detail"
                width={900}
                height={700}
                dark
                label="Uniform finishing detail"
              />
            </div>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold uppercase leading-tight tracking-[0.04em] text-paper md:text-2xl">
              A white glove manufacturing experience
            </h2>
            <p className="mt-3 max-w-[65ch] text-base leading-[1.6] text-mute-dark">
              Every order is made at our factory in Lugbe, Abuja. Choose logo
              embroidery or printing, colours and sizes to your requirements.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="/bulk-custom" variant="light">
                Request a quote
              </Button>
              <Button href="/contact" variant="outline-light">
                Contact our team
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
