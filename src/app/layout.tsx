import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, IBM_Plex_Sans, Instrument_Serif, JetBrains_Mono, Syne } from "next/font/google";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { KineticFx } from "@/components/kinetic-fx";
import { MotionProvider } from "@/components/motion-provider";
import { site } from "@/content/site";
import { jsonLd, siteJsonLd } from "@/lib/seo";
import { themeBootScript } from "@/lib/theme-config";
import "./globals.css";

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
});

const plex = IBM_Plex_Sans({
  variable: "--font-plex",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  preload: false,
});

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  axes: ["opsz"],
  preload: false,
});

const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  preload: false,
});

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name}, ${site.role}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  openGraph: { type: "website", locale: "en_US", siteName: site.name },
  twitter: { card: "summary_large_image", creator: "@mmhtanim" },
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  category: "technology",
  keywords: [
    site.name,
    site.shortName,
    "Backend-focused AI Engineer",
    "Full-Stack AI Engineer",
    "Backend engineer Bangladesh",
    "Full-stack developer Bangladesh",
    "NestJS developer",
    "Next.js developer",
    "TypeScript",
    "Multi-tenant SaaS",
    "AI agents",
    "RAG",
    "WebRTC",
    "Chattogram",
  ],
  // No robots here, it would conflict with the noindex Next adds to 404s.
  robots: { "max-image-preview": "large", "max-snippet": -1 },
  formatDetection: { email: false, telephone: false, address: false },
};

export const viewport: Viewport = {
  themeColor: "#2d3e5d",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // data-theme is set by the boot script
    <html
      lang="en"
      className={`${jetbrains.variable} ${plex.variable} ${bricolage.variable} ${instrument.variable} ${syne.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootScript }} />
      </head>
      <body className="flex min-h-dvh flex-col">
        <div aria-hidden className="theme-fx" />
        <KineticFx />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" className="flex-1">
          <MotionProvider>{children}</MotionProvider>
        </main>
        <SiteFooter />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd(siteJsonLd) }}
        />
      </body>
    </html>
  );
}
