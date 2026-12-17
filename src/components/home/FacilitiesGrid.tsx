import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { FacilityCard } from "@/components/home/FacilityCard";
import { FACILITIES } from "@/data/site";

export function FacilitiesGrid() {
  const showUnconfirmed = process.env.NEXT_PUBLIC_SHOW_UNCONFIRMED === "true";
  const visibleFacilities = showUnconfirmed
    ? FACILITIES
    : FACILITIES.filter((f) => !f.unconfirmed);

  if (visibleFacilities.length === 0) return null;

  return (
    <Section variant="light">
      <Container>
        <SectionTitle title="Our facilities & showrooms" />
        <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:pb-0">
          {visibleFacilities.map((facility) => (
            <FacilityCard key={facility.id} facility={facility} />
          ))}
        </div>
      </Container>
    </Section>
  );
}
