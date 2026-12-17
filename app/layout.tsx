import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SiteAnalytics } from "../components/site-analytics";
import { CookieConsent } from "../components/cookie-consent";
import { ChatBubble } from "../components/chat-bubble";
import { SiteMotion } from "../components/site-motion";
import { businessSchema, pageMetadata } from "../components/site-seo";
import { StructuredData } from "../components/structured-data";
import { FestiveSnow } from "../components/festive";
import { festiveBootScript } from "../components/festive-season";
// The root holds the shared defaults only. Each page sets its own canonical,
// so a missing page never inherits the homepage's canonical.
const { alternates: _homeAlternates, ...siteDefaults } = pageMetadata({ title: "Website Design in Newcastle & Pretoria", description: "Business and e-commerce websites from Newcastle, KZN, and Pretoria. Serving KZN, Pretoria and Centurion, with remote support across South Africa.", path: "/" });
export const metadata: Metadata = {
  ...siteDefaults,
  metadataBase: new URL("https://ntombii.tech"),
  title: { default: "Website Design in Newcastle & Pretoria | Ntombii Tech", template: "%s | Ntombii Tech" },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }, { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" }, { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" }],
    shortcut: "/favicon.ico",
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/site.webmanifest",
  verification: { google: "B06mCRBoqWCGnFg93jN7ghc3dO-6hQvvoDtp2ulNBNs" },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#253744" };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en-ZA"><head><link rel="preload" href="/fonts/aeonik-regular.woff" as="font" type="font/woff" crossOrigin="anonymous" /><script dangerouslySetInnerHTML={{ __html: festiveBootScript }} /></head><body><StructuredData data={businessSchema} />{children}<SiteAnalytics /><CookieConsent /><ChatBubble /><SiteMotion /><FestiveSnow /></body></html>;
}
