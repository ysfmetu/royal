const getSiteUrl = () => {
  const url = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  // Remove trailing slash if present
  return url.endsWith("/") ? url.slice(0, -1) : url;
};

export const siteConfig = {
  name: "Royal Peyzaj",
  shortName: "Royal",
  description:
    "Ankara'da peyzaj tasarımı, bahçe düzenleme, rulo çim, otomatik sulama ve bahçe bakım hizmetleri sunan uzman peyzaj firması.",
  locale: "tr_TR",
  language: "tr",
  city: "Ankara",
  country: "TR",
  phoneDisplay: "0532 489 56 99",
  phoneE164: "+905324895699",
  whatsappNumber: "905324895699",
  siteUrl: getSiteUrl(),
};
