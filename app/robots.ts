import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/briefs"],
    },
    sitemap: "https://ntombii.tech/sitemap.xml",
  };
}

