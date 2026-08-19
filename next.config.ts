import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      { source: '/hizmetler/peyzaj-tasarim-ve-uygulama', destination: '/hizmetler', permanent: true },
      { source: '/hizmetler/bahce-duzenleme', destination: '/hizmetler', permanent: true },
      { source: '/hizmetler/rulo-cim-uygulamasi', destination: '/hizmetler', permanent: true },
      { source: '/hizmetler/otomatik-sulama-sistemleri', destination: '/hizmetler', permanent: true },
      { source: '/hizmetler/bahce-bakimi', destination: '/hizmetler', permanent: true },
      { source: '/hizmetler/sert-zemin-ve-dogal-tas', destination: '/hizmetler', permanent: true }
    ];
  },
  images: {
    formats: ["image/webp", "image/avif"],
    deviceSizes: [375, 640, 768, 1024, 1280, 1920],
    imageSizes: [64, 128, 256, 512],
  },
};

export default nextConfig;
