import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { TextLink } from "@/components/ui/TextLink";
import type { Facility } from "@/lib/types";

type FacilityCardProps = {
  facility: Facility;
};

export function FacilityCard({ facility }: FacilityCardProps) {
  return (
    <article className="flex w-[280px] shrink-0 snap-start flex-col md:w-auto">
      <div className="aspect-[16/10] w-full overflow-hidden border border-line bg-fog">
        <ImagePlaceholder
          slot={facility.imageSlot}
          width={1200}
          height={750}
          className="border-0"
        />
      </div>
      <h3 className="mt-3 font-display text-sm font-bold uppercase tracking-[0.08em] text-ink">
        {facility.title}
      </h3>
      <p className="mt-1 text-sm leading-relaxed text-mute">
        {facility.description}
      </p>
      <div className="mt-2">
        <TextLink href={facility.href} className="text-xs font-semibold uppercase tracking-[0.12em]">
          Learn more
        </TextLink>
      </div>
    </article>
  );
}
