import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Breadcrumbs } from "@/components/catalog/Breadcrumbs";
import { PRESS_POSTS } from "@/data/press";

export const metadata: Metadata = pageMetadata(
  "Our Press | DLK Clothing Signatures",
  "Press releases and updates from DLK Clothing Signatures Limited.",
  "/blog",
);

export default function BlogPage() {
  return (
    <main>
      <Section variant="light">
        <Container>
          <Breadcrumbs
            items={[{ label: "Home", href: "/" }, { label: "Our Press" }]}
          />
          <h1 className="font-display text-[28px] font-extrabold uppercase leading-[1.05] md:text-[40px]">
            Our press
          </h1>
          <div className="mt-8 divide-y divide-line border-y border-line">
            {PRESS_POSTS.map((post) => (
              <article key={post.slug} className="py-6">
                <time
                  dateTime={post.date}
                  className="text-[11px] font-medium uppercase tracking-[0.1em] text-mute"
                >
                  {post.date}
                </time>
                <h2 className="mt-2 font-display text-lg font-bold uppercase tracking-[0.04em] text-ink">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="hover:text-brand focus-visible:outline-2 focus-visible:outline-brand"
                  >
                    {post.title}
                  </Link>
                </h2>
                <p className="mt-2 max-w-[65ch] text-sm leading-relaxed text-mute">
                  {post.summary}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </Section>
    </main>
  );
}
