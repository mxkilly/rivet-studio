import type { MetadataRoute } from "next";

import { siteConfig } from "@/lib/site";

const isLive = process.env.NEXT_PUBLIC_SITE_LIVE === "true";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        ...(isLive
          ? { allow: "/", disallow: ["/api/", "/ulxcodesadmin"] }
          : { disallow: "/" }),
      },
    ],
    ...(isLive ? { sitemap: `${siteConfig.url}/sitemap.xml`, host: siteConfig.url } : {}),
  };
}
