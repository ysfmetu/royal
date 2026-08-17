import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

export default function robots(): MetadataRoute.Robots {
  // Varsayılan olarak Vercel ortamını kontrol ediyoruz. Vercel dışında host edilecekse,
  // production ortamında bu değerleri dışarıdan yönetmek gerekir.
  const isVercelPreview = process.env.VERCEL_ENV === "preview" || process.env.VERCEL_ENV === "development";
  // Sadece build alınmış ve Vercel Preview OLMAYAN ortamları production kabul ediyoruz.
  const isProduction = process.env.NODE_ENV === "production" && !isVercelPreview;

  return {
    rules: {
      userAgent: "*",
      allow: isProduction ? ["/"] : undefined,
      disallow: isProduction ? ["/api/", "/_next/"] : ["/"],
    },
    sitemap: `${siteConfig.siteUrl}/sitemap.xml`,
  };
}
