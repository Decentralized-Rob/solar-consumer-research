import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: ["/", "/cases/sunrun-court-records?page=2$"],
      disallow: ["/api/", "/cases/sunrun-court-records?*"],
    },
    sitemap: "https://solarcomplaint.com/sitemap.xml",
    host: "https://solarcomplaint.com",
  };
}
