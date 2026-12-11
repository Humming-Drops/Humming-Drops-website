import { Pic } from "@/components/builder/media";

/** The rounded full-width photo with a large headline, shared by the public pages. */
export function PhotoHero({
  title,
  text,
  image,
  alt,
  position = "object-center",
  compact = false,
  children,
}: {
  title: string;
  text: string;
  image: string;
  alt: string;
  position?: string;
  /** Shorter version for inner pages. */
  compact?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <div className="px-3 pt-3 sm:px-4 sm:pt-4">
      <div
        className={`relative isolate flex items-end overflow-hidden rounded-3xl ${
          compact ? "min-h-[460px] lg:h-[calc(100svh-14rem)] lg:max-h-[640px]" : "min-h-[580px] lg:h-[calc(100svh-7rem)] lg:max-h-[820px]"
        }`}
      >
        <Pic src={image} alt={alt} priority sizes="100vw" className={`-z-10 object-cover ${position}`} />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-black/80 via-black/40 to-black/0" />
        <div className="flex w-full flex-col gap-8 p-6 sm:p-10 lg:flex-row lg:items-end lg:justify-between lg:p-14">
          <h1
            className={`max-w-[12ch] font-display leading-[0.92] text-white ${
              compact ? "text-[clamp(2.75rem,6vw,5.5rem)]" : "text-[clamp(3.25rem,8vw,7.25rem)]"
            }`}
          >
            {title}
          </h1>
          <div className="max-w-sm lg:pb-2">
            <p className="text-lg leading-snug text-white">{text}</p>
            {children && <div className="mt-6">{children}</div>}
          </div>
        </div>
      </div>
    </div>
  );
}
