import Image from "next/image";
import { ImageIcon } from "lucide-react";

type Photo = { file: string; alt?: string; position?: string; contain?: boolean };

const photos: Record<string, Photo> = {
  "hero-main": { file: "factory-floor", position: "object-[62%_center] md:object-center" },
  "mfg-floor": { file: "factory-floor", alt: "Workers at the orange press on the DLK factory floor" },
  "mfg-detail": { file: "factory-workstation", alt: "Operator at a footwear production machine", position: "object-[65%_center]" },
  "facility-factory": { file: "factory-exterior", alt: "DLK factory buildings and driveway in Lugbe" },
  "col-peak-picks": { file: "industrial-boots" },
  "col-top-sellers": { file: "blue-boots" },
  "col-industrial-ppe": { file: "orange-coverall", contain: true },
  "tile-footwear": { file: "industrial-boots" },
  "tile-ppe": { file: "ppe-worksite", position: "object-[center_32%]" },
  "icon-coverall": { file: "hi-vis-coverall", contain: true },
  "icon-boots": { file: "work-boot", contain: true },
  "icon-vest": { file: "ppe-worksite" },
};

type ImagePlaceholderProps = {
  slot: string;
  width: number;
  height: number;
  dark?: boolean;
  className?: string;
  label?: string;
  src?: string;
  sizes?: string;
};

export function ImagePlaceholder({
  slot,
  width,
  dark = false,
  className = "",
  label,
  src,
  sizes: imageSizes,
}: ImagePlaceholderProps) {
  const photo: Photo | undefined = src ? { file: src, contain: true } : photos[slot];
  if (photo) {
    const hero = slot === "hero-main";
    const sizes = hero
      ? "100vw"
      : slot.startsWith("icon-")
        ? "72px"
        : width <= 800
          ? "(max-width: 1023px) 50vw, 310px"
          : "(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 620px";

    return (
      <div className={`relative h-full w-full overflow-hidden ${photo.contain ? "bg-paper" : ""} ${className}`}>
        <Image
          src={src ?? `/images/${photo.file}.webp`}
          alt={photo.alt ?? label ?? ""}
          fill
          sizes={imageSizes ?? sizes}
          preload={hero}
          className={`${photo.contain ? "object-contain" : "object-cover"} ${photo.position ?? ""}`}
        />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`flex h-full w-full items-center justify-center border p-4 ${
        dark
          ? "border-line-dark bg-ink-2 text-mute-dark"
          : "border-line bg-fog text-mute"
      } ${className}`}
    >
      <ImageIcon size={24} strokeWidth={1.25} className="opacity-40" />
    </div>
  );
}
