import Link from "next/link";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";

type CollectionTileProps = {
  title: string;
  caption?: string;
  href: string;
  slot: string;
  width?: number;
  height?: number;
  aspectClass?: string;
  accentCaption?: boolean;
};

export function CollectionTile({
  title,
  caption = "View collection",
  href,
  slot,
  width = 800,
  height = 1000,
  aspectClass = "aspect-[4/5]",
  accentCaption = false,
}: CollectionTileProps) {
  return (
    <Link
      href={href}
      className={`group relative block overflow-hidden bg-ink ${aspectClass} focus-visible:outline-2 focus-visible:outline-brand focus-visible:outline-offset-2`}
    >
      <div className="h-full w-full transition-transform duration-400 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100">
        <ImagePlaceholder
          slot={slot}
          width={width}
          height={height}
          dark
          className="border-0"
        />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(0deg, rgb(0 0 0 / 0.75) 0%, rgb(0 0 0 / 0) 65%)",
        }}
      />
      <div className="absolute inset-x-0 bottom-0 p-4 md:p-5">
        <h3 className="font-display text-base font-bold uppercase tracking-[0.04em] text-paper md:text-lg">
          {title}
        </h3>
        {caption ? (
          <p
            className={`mt-1 text-xs font-medium uppercase tracking-[0.1em] ${
              accentCaption ? "text-brand-on-dark" : "text-mute-dark"
            }`}
          >
            {caption}
          </p>
        ) : null}
      </div>
    </Link>
  );
}
