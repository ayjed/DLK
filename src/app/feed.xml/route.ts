import { PRESS_POSTS } from "@/data/press";
import { SITE_INFO } from "@/data/site";
import { SITE_URL, absoluteUrl } from "@/lib/seo";

function escapeXml(value: string) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&apos;");
}

export function GET() {
  const items = [...PRESS_POSTS].sort((a, b) => b.date.localeCompare(a.date)).map(post => {
    const url = escapeXml(absoluteUrl(`/blog/${post.slug}`));
    return `<item><title>${escapeXml(post.title)}</title><link>${url}</link><guid isPermaLink="true">${url}</guid><description>${escapeXml(post.summary)}</description><pubDate>${new Date(post.date).toUTCString()}</pubDate></item>`;
  }).join("");
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>${escapeXml(SITE_INFO.legalName)} – Press</title><link>${escapeXml(SITE_URL)}</link><description>${escapeXml(SITE_INFO.description)}</description><language>en-NG</language><atom:link href="${escapeXml(absoluteUrl("/feed.xml"))}" rel="self" type="application/rss+xml"/>${items}</channel></rss>`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
