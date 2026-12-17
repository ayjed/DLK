type ImagePlaceholderProps = {
  slot: string;
  width: number;
  height: number;
  dark?: boolean;
  className?: string;
  label?: string;
};

/**
 * Flat placeholder box showing the image slot name and target dimensions until real photography is supplied.
 */
export function ImagePlaceholder({
  slot,
  width,
  height,
  dark = false,
  className = "",
  label,
}: ImagePlaceholderProps) {
  return (
    <div
      role="img"
      aria-label={label ?? `Placeholder for ${slot} (${width}×${height})`}
      className={`flex h-full w-full flex-col items-center justify-center border p-4 text-center ${
        dark
          ? "border-line-dark bg-ink-2 text-mute-dark"
          : "border-line bg-fog text-mute"
      } ${className}`}
    >
      <span className="text-[11px] font-semibold uppercase tracking-[0.12em]">
        {slot}
      </span>
      <span className="mt-1 text-[11px] tracking-[0.06em]">
        {width} × {height}
      </span>
    </div>
  );
}
