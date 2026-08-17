import { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

// Temel web app metadata ve mobil tarayıcı görünümü sağlar.
// Not: Service worker bulunmadığı için offline çalışma veya installable PWA garantisi vermez.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.name,
    short_name: siteConfig.shortName,
    description: siteConfig.description,
    start_url: "/",
    display: "standalone",
    background_color: "#FAFAF9", // stone-50 (kırık beyaz)
    theme_color: "#1A3626", // forest (koyu orman yeşili)
    lang: siteConfig.language,
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
