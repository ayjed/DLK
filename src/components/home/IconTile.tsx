import Link from "next/link";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";

type IconTileProps = {
  label: string;
  href: string;
  slot: string;
};

export function IconTile({ label, href, slot }: IconTileProps) {
  return (
    <Link
      href={href}
      className="group flex shrink-0 snap-start flex-col items-center text-center focus-visible:outline-2 focus-visible:outline-brand focus-visible:outline-offset-2"
    >
      <div className="h-[72px] w-[72px] overflow-hidden border border-line bg-fog transition-colors duration-150 group-hover:border-ink">
        <ImagePlaceholder slot={slot} width={400} height={400} className="border-0 p-1" />
      </div>
      <span className="mt-2 max-w-[96px] text-[11px] font-semibold uppercase leading-tight tracking-[0.1em] text-ink group-hover:text-brand">
        {label}
      </span>
    </Link>
  );
}
