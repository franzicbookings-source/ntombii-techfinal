import type { NextConfig } from "next";
import { legacyRedirects } from "./worker/legacy-redirects";

// On Vercel the Cloudflare worker does not run, so the same old-URL
// redirects are served by Next.js as permanent 301s.
const nextConfig: NextConfig = {
  async redirects() {
    return Object.entries(legacyRedirects).map(([source, destination]) => ({ source, destination, statusCode: 301 as const }));
  },
};

export default nextConfig;
