import { Smartphone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { SITE_INFO } from "@/data/site";

export function AppBanner() {
  return (
    <section aria-label="DLK Mobile App" className="bg-ink text-paper">
      <Container className="py-10 md:py-12">
        <div className="max-w-3xl">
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

        </div>
      </Container>
    </section>
  );
}
