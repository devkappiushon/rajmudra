import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Analytics } from "@vercel/analytics/next";
import { AnalyticsBridge } from "@/components/analytics-bridge";
import { EngagementTracker } from "@/components/engagement-tracker";
import { WebVitals } from "@/components/web-vitals";
import { ConsentBanner } from "@/components/consent-banner";
import { SmoothAnchor } from "@/components/smooth-anchor";
import { SITE_CARD } from "@/lib/metadata";
import "./globals.css";

// Loaded with a <link>, not next/font (no Google download at build time) and not
// a CSS @import (dropped in dev, slower in production). Google silently leaves a
// family out when an axis range is wrong: Bricolage's optical size is 12..96.
const FONTS_URL =
  "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,600..800&family=Anek+Devanagari:wght@700;800&family=Poppins:wght@400;500;600;700;800&display=swap";

const siteUrl = "https://rajmudramedia.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Rajmudra, Build on systems you control forever",
    template: "%s, Rajmudra",
  },
  description:
    "Rajmudra helps creators, consultants and growing businesses run bookings, payments, events and communities on systems they own, with no platform commissions.",
  keywords: [
    "Rajmudra",
    "self-hosted business tools",
    "bookings",
    "payments",
    "events",
    "communities",
    "own your infrastructure",
  ],
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Rajmudra Media",
    title: "Rajmudra, Build on systems you control forever",
    description:
      "One connected ecosystem for bookings, payments, events, and communities, built for ownership, not dependency.",
    images: [SITE_CARD],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rajmudra, Build on systems you control forever",
    description:
      "One connected ecosystem for bookings, payments, events, and communities, built for ownership.",
    images: [SITE_CARD],
  },
  // No site-wide canonical: a page that inherited one would tell Google it's a
  // duplicate of the homepage. Every indexable page sets its own.
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
      suppressHydrationWarning
    >
      <head>
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href={FONTS_URL} precedence="default" />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
        <SmoothAnchor />
        {/* Vercel Web Analytics only works when served by Vercel; anywhere else
            its /_vercel/insights/script.js 404s and logs console errors. */}
        {process.env.VERCEL ? <Analytics /> : null}
        <AnalyticsBridge />
        <EngagementTracker />
        <WebVitals />
        <ConsentBanner />
      </body>
    </html>
  );
}
