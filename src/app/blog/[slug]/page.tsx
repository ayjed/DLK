import { pageMetadata, buildArticleJsonLd, serializeJsonLd } from "@/lib/seo";
import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Breadcrumbs } from "@/components/catalog/Breadcrumbs";
import { PRESS_POSTS } from "@/data/press";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return PRESS_POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = PRESS_POSTS.find((p) => p.slug === slug);
  if (!post) return { title: "Post Not Found" };

  return pageMetadata(`${post.title} | DLK Clothing Signatures`, post.summary, `/blog/${post.slug}`);
}

async function BlogPostContent({ params }: PageProps) {
  const { slug } = await params;
  const post = PRESS_POSTS.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(buildArticleJsonLd(post)) }} />
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Our Press", href: "/blog" },
          { label: post.title },
        ]}
      />
      <time
        dateTime={post.date}
        className="text-[11px] font-medium uppercase tracking-[0.1em] text-mute"
      >
        {post.date}
      </time>
      <h1 className="mt-2 max-w-3xl font-display text-[26px] font-extrabold uppercase leading-[1.1] md:text-[38px]">
        {post.title}
      </h1>
      <p className="mt-4 max-w-[65ch] text-base leading-[1.6] text-ink">
        {post.summary}
      </p>
      <p className="mt-6 max-w-[65ch] border border-line bg-fog p-4 text-xs text-mute">
        {post.body}
      </p>
      <div className="mt-8">
        <Button href="/blog" variant="outline-dark">
          Back to press
        </Button>
      </div>
    </>
  );
}

export default function BlogPostPage({ params }: PageProps) {
  return (
    <main>
      <Section variant="light">
        <Container>
          <Suspense fallback={<p className="text-sm text-mute">Loading post...</p>}>
            <BlogPostContent params={params} />
          </Suspense>
        </Container>
      </Section>
    </main>
  );
}
