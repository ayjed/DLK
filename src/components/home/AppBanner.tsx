import { Smartphone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { SITE_INFO } from "@/data/site";

export function AppBanner() {
  return (
    <section aria-label="DLK Mobile App" className="bg-ink text-paper">
      <Container className="py-10 md:py-12">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2">
          <div>
            <h2 className="font-display text-xl font-bold uppercase tracking-[0.04em] text-paper md:text-2xl">
              The DLK Clothing app
            </h2>
            <p className="mt-2 max-w-[65ch] text-base leading-[1.6] text-mute-dark">
              Shopping made easy with our mobile app.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={SITE_INFO.appStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 border border-paper bg-paper px-5 text-xs font-semibold uppercase tracking-[0.12em] text-ink transition-colors duration-150 hover:bg-transparent hover:text-paper focus-visible:outline-2 focus-visible:outline-brand focus-visible:outline-offset-2"
              >
                <Icon icon={Smartphone} size={16} />
                Download on the App Store
              </a>
              <a
                href={SITE_INFO.googlePlayUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 border border-paper bg-transparent px-5 text-xs font-semibold uppercase tracking-[0.12em] text-paper transition-colors duration-150 hover:bg-paper hover:text-ink focus-visible:outline-2 focus-visible:outline-brand focus-visible:outline-offset-2"
              >
                <Icon icon={Smartphone} size={16} />
                Get it on Google Play
              </a>
            </div>
          </div>

          <div className="flex items-center justify-center md:justify-end">
            <div className="relative flex h-[200px] w-full max-w-[380px] items-center justify-end">
              <div className="h-[180px] w-[220px] border border-line-dark bg-ink-2">
                <ImagePlaceholder
                  slot="app-screens"
                  width={900}
                  height={600}
                  dark
                  label="DLK mobile app screen preview"
                  className="border-0"
                />
              </div>
              <div className="-ml-10 mt-6 h-[180px] w-[200px] border border-line-dark bg-ink-2">
                <ImagePlaceholder
                  slot="app-screens"
                  width={900}
                  height={600}
                  dark
                  label="DLK mobile app catalogue preview"
                  className="border-0"
                />
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
