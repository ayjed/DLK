import type { Metadata } from "next";
import { Archivo, IBM_Plex_Sans } from "next/font/google";
import { UtilityBar } from "@/components/layout/UtilityBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { AuthProvider } from "@/lib/auth";
import { CartProvider } from "@/lib/cart";
import { buildOrganizationJsonLd, buildWebsiteJsonLd, serializeJsonLd, SITE_URL, SEARCH_INDEXING_ENABLED } from "@/lib/seo";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  weight: ["700", "800"],
  display: "swap",
});

const ibmPlexSans = IBM_Plex_Sans({
  variable: "--font-ibm-plex-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "DLK Clothing Signatures Limited",
  description:
    "Garment, PPE, Shoe and Outsole manufacturing company with factories located in Lugbe, Abuja.",
  robots: { index: SEARCH_INDEXING_ENABLED, follow: true },
  openGraph: {
    type: "website",
    siteName: "DLK Clothing Signatures Limited",
    locale: "en_NG",
  },
  twitter: {
    card: "summary_large_image",
  },
  icons: { icon: "/images/dlk-logo-transparent.webp" },
  alternates: { types: { "application/rss+xml": "/feed.xml" } },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-NG"
      className={`${archivo.variable} ${ibmPlexSans.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col font-sans">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(buildOrganizationJsonLd()) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(buildWebsiteJsonLd()) }} />
        <AuthProvider>
          <CartProvider>
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-ink focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:uppercase focus:tracking-[0.12em] focus:text-paper focus:outline-2 focus:outline-brand"
            >
              Skip to main content
            </a>
            <UtilityBar />
            <Header />
            <div id="main-content" className="flex-1">
              {children}
            </div>
            <Footer />
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
