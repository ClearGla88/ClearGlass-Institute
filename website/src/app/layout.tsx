import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { Backdrop } from "@/components/Backdrop";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { Providers } from "@/components/Providers";
import { organizationJsonLd, websiteJsonLd } from "@/lib/jsonld";
import { allowIndexing, site } from "@/lib/site";
import "./globals.css";

// Fonts are bundled with the site: no request leaves for a font service.
const inter = localFont({
  src: "../../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  variable: "--font-inter",
  weight: "100 900",
  display: "swap",
});
const fraunces = localFont({
  src: "../../node_modules/@fontsource-variable/fraunces/files/fraunces-latin-wght-normal.woff2",
  variable: "--font-fraunces",
  weight: "100 900",
  display: "swap",
});
const jetbrains = localFont({
  src: "../../node_modules/@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2",
  variable: "--font-jetbrains",
  weight: "100 800",
  display: "swap",
});

const description =
  "ClearGlass Institute is a proposed Ontario not-for-profit for public education in AI literacy, cybersecurity resilience, digital safety and transparent technology.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "ClearGlass Institute | Responsible technology for safer communities",
    template: "%s | ClearGlass Institute",
  },
  description,
  applicationName: site.name,
  alternates: { canonical: "/" },
  // No indexing until the formation record says the site is live.
  robots: allowIndexing ? { index: true, follow: true } : { index: false, follow: false },
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: site.locale,
    url: "/",
    title: "ClearGlass Institute",
    description,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "ClearGlass Institute: Clear systems. Safer communities. Responsible technology." }],
  },
  twitter: {
    card: "summary_large_image",
    title: "ClearGlass Institute",
    description,
    images: ["/og.png"],
  },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  themeColor: "#04060b",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const organization = organizationJsonLd();
  return (
    <html lang="en-CA" className={`${inter.variable} ${fraunces.variable} ${jetbrains.variable}`}>
      <head>
        <noscript>
          <style>{"[data-reveal]{opacity:1 !important;transform:none !important}"}</style>
        </noscript>
      </head>
      <body className="min-h-dvh overflow-x-hidden">
        <a
          href="#main"
          className="sr-only rounded-full bg-signal-400 px-4 py-2 font-semibold text-ink-950 focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60]"
        >
          Skip to main content
        </a>
        <Providers>
          <Backdrop />
          <Header />
          <main id="main" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <Footer />
        </Providers>
        <JsonLd data={websiteJsonLd()} />
        {organization ? <JsonLd data={organization} /> : null}
      </body>
    </html>
  );
}
