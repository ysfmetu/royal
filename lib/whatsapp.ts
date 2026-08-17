import { companyContact } from "@/data/contact";

export interface ContactFormData {
  fullName: string;
  phone: string;
  district: string;
  service: string; // Will receive the Title of the service, not the slug, to make it readable in WhatsApp
  areaType?: string;
  estimatedArea?: string;
  message: string;
}

export function buildWhatsAppUrl(formData: ContactFormData): string {
  const parts: string[] = [];

  parts.push("Merhaba Royal Peyzaj,");
  parts.push("Peyzaj hizmeti hakkında bilgi ve teklif almak istiyorum.\n");

  parts.push(`Ad Soyad: ${formData.fullName.trim()}`);
  parts.push(`Telefon: ${formData.phone.trim()}`);
  parts.push(`İlçe / Bölge: ${formData.district}`);
  parts.push(`İlgilendiğim Hizmet: ${formData.service}`);

  if (formData.areaType) {
    parts.push(`Alan Türü: ${formData.areaType}`);
  }

  if (formData.estimatedArea && formData.estimatedArea.trim() !== "") {
    parts.push(`Yaklaşık Alan: ${formData.estimatedArea.trim()} m²`);
  } else {
    parts.push(`Yaklaşık Alan: Belirtilmedi`);
  }

  parts.push(`\nTalebim:\n${formData.message.trim()}\n`);
  parts.push("Bu talebi royalpeyzaj web sitesi üzerinden oluşturdum.");

  const text = parts.join("\n");
  const encodedText = encodeURIComponent(text);

  return `https://wa.me/${companyContact.whatsappNumber}?text=${encodedText}`;
}
