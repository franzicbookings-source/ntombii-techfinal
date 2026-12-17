import type { NextConfig } from "next";
import { legacyRedirects } from "./worker/legacy-redirects";

// On Vercel the Cloudflare worker does not run, so the same old-URL
// redirects are served by Next.js as permanent 301s.
const nextConfig: NextConfig = {
  async redirects() {
    // One address for Google: canonical tags, the sitemap and structured data
    // all use ntombii.tech, so the www address sends visitors there too.
    const wwwToApex = { source: "/:path*", has: [{ type: "host" as const, value: "www.ntombii.tech" }], destination: "https://ntombii.tech/:path*", statusCode: 301 as const };
    return [wwwToApex, ...Object.entries(legacyRedirects).map(([source, destination]) => ({ source, destination, statusCode: 301 as const }))];
  },
};

export default nextConfig;
