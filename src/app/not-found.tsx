import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <main>
      <Section variant="light">
        <Container className="py-10 md:py-16">
          <p className="text-[11px] font-medium uppercase tracking-[0.1em] text-mute">
            Error 404
          </p>
          <h1 className="mt-2 font-display text-[28px] font-extrabold uppercase leading-[1.05] md:text-[44px]">
            Page not found
          </h1>
          <p className="mt-3 max-w-[65ch] text-base leading-[1.6] text-mute">
            The page you requested could not be found. Browse our catalogue or
            request a quote from our Abuja factory.
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <Button href="/shop" variant="dark">
              Shop now
            </Button>
            <Button href="/bulk-custom" variant="outline-dark">
              Request a quote
            </Button>
          </div>
        </Container>
      </Section>
    </main>
  );
}
