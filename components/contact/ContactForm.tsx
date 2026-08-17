"use client";

import { useState, useRef, useEffect } from "react";
import { Send, AlertCircle, CheckCircle2 } from "lucide-react";
import { services } from "@/data/services";
import { AREA_TYPES, ANKARA_DISTRICTS } from "@/data/contact";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { validateForm, ValidationErrors } from "@/lib/contact-validation";
import { cn } from "@/lib/utils";

interface ContactFormProps {
  compact?: boolean;
}

export default function ContactForm({ compact = false }: ContactFormProps) {
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    district: "",
    service: "",
    areaType: "",
    estimatedArea: "",
    message: "",
    consent: false,
  });

  const [errors, setErrors] = useState<ValidationErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");
  const formRef = useRef<HTMLFormElement>(null);

  // Focus management for errors
  useEffect(() => {
    if (Object.keys(errors).length > 0) {
      const firstErrorField = document.querySelector('[aria-invalid="true"]') as HTMLElement;
      if (firstErrorField) {
        firstErrorField.focus();
      }
    }
  }, [errors]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    const isCheckbox = type === "checkbox";
    const checked = isCheckbox ? (e.target as HTMLInputElement).checked : undefined;

    setFormData((prev) => ({
      ...prev,
      [name]: isCheckbox ? checked : value,
    }));

    // Clear error for this field when user starts typing
    if (errors[name as keyof ValidationErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const validServiceSlugs = services.map(s => s.slug);
    // Our form value for service is the slug, but the WhatsApp message should use the readable title.
    const validationErrors = validateForm(formData, validServiceSlugs);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setStatus("submitting");

    // Find the readable service title
    const selectedService = services.find(s => s.slug === formData.service);
    
    const dataForWhatsApp = {
      ...formData,
      service: selectedService ? selectedService.title : formData.service,
    };

    const url = buildWhatsAppUrl(dataForWhatsApp);

    // Give a tiny delay for visual feedback before opening
    setTimeout(() => {
      setStatus("success");
      window.open(url, "_blank", "noopener,noreferrer");
    }, 400);
  };

  const handleReset = () => {
    setFormData({
      fullName: "",
      phone: "",
      district: "",
      service: "",
      areaType: "",
      estimatedArea: "",
      message: "",
      consent: false,
    });
    setErrors({});
    setStatus("idle");
  };

  const inputClasses =
    "w-full rounded border bg-white px-3.5 py-3 text-sm text-stone-800 placeholder-stone-400 transition-colors focus:outline-none focus:ring-2 focus:ring-forest focus:border-transparent min-h-[44px]";
  const labelClasses = "mb-1.5 block text-sm font-medium text-stone-700";
  const errorTextClasses = "mt-1.5 text-xs text-red-600 font-medium flex items-center gap-1";

  if (status === "success") {
    return (
      <div className="flex h-full flex-col items-center justify-center rounded-sm border border-stone-200 bg-stone-50 px-8 py-16 text-center shadow-sm" aria-live="polite">
        <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-forest/10">
          <CheckCircle2 className="h-8 w-8 text-forest" aria-hidden="true" />
        </div>
        <h3 className="mb-3 font-serif text-2xl font-semibold text-stone-900">
          WhatsApp Açıldı
        </h3>
        <p className="mb-8 max-w-sm text-base leading-relaxed text-stone-600">
          Talebinizi tamamlamak için hazırlanan mesajı WhatsApp üzerinden gönderin. Biz de size en kısa sürede dönüş yapalım.
        </p>
        <button
          onClick={handleReset}
          className="rounded border-2 border-forest px-6 py-2.5 text-sm font-semibold text-forest transition-colors hover:bg-forest hover:text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2"
        >
          Yeni Form Doldur
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-sm bg-white p-6 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] md:p-8 lg:p-10 border border-stone-100">
      <div className="mb-8 border-b border-stone-100 pb-6">
        <h3 className="font-serif text-2xl font-semibold text-stone-900">
          Projenizi Kısaca Anlatın
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-stone-500">
          Bilgileri doldurduğunuzda talebiniz WhatsApp mesajı olarak hazırlanacaktır. Mesaj yalnızca WhatsApp&apos;ta gönder düğmesine bastığınızda Royal Peyzaj&apos;a ulaşır.
        </p>
      </div>

      <form ref={formRef} onSubmit={handleSubmit} noValidate className="space-y-6">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor="fullName" className={labelClasses}>
              Ad Soyad <span className="text-red-500" aria-hidden="true">*</span>
            </label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              required
              autoComplete="name"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Örn: Ahmet Yılmaz"
              aria-invalid={!!errors.fullName}
              aria-describedby={errors.fullName ? "fullName-error" : undefined}
              className={cn(inputClasses, errors.fullName ? "border-red-300 focus:ring-red-500" : "border-stone-200")}
            />
            {errors.fullName && (
              <p id="fullName-error" className={errorTextClasses}><AlertCircle className="h-3.5 w-3.5" />{errors.fullName}</p>
            )}
          </div>
          <div>
            <label htmlFor="phone" className={labelClasses}>
              Telefon <span className="text-red-500" aria-hidden="true">*</span>
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              inputMode="tel"
              required
              autoComplete="tel"
              value={formData.phone}
              onChange={handleChange}
              placeholder="05xx xxx xx xx"
              aria-invalid={!!errors.phone}
              aria-describedby={errors.phone ? "phone-error" : undefined}
              className={cn(inputClasses, errors.phone ? "border-red-300 focus:ring-red-500" : "border-stone-200")}
            />
            {errors.phone && (
              <p id="phone-error" className={errorTextClasses}><AlertCircle className="h-3.5 w-3.5" />{errors.phone}</p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor="district" className={labelClasses}>
              İlçe / Bölge <span className="text-red-500" aria-hidden="true">*</span>
            </label>
            <select
              id="district"
              name="district"
              required
              value={formData.district}
              onChange={handleChange}
              aria-invalid={!!errors.district}
              aria-describedby={errors.district ? "district-error" : undefined}
              className={cn(inputClasses, "bg-white", errors.district ? "border-red-300 focus:ring-red-500" : "border-stone-200", !formData.district && "text-stone-500")}
            >
              <option value="" disabled>İlçe seçiniz</option>
              {ANKARA_DISTRICTS.map((d) => (
                <option key={d} value={d} className="text-stone-900">
                  {d}
                </option>
              ))}
            </select>
            {errors.district && (
              <p id="district-error" className={errorTextClasses}><AlertCircle className="h-3.5 w-3.5" />{errors.district}</p>
            )}
          </div>
          <div>
            <label htmlFor="service" className={labelClasses}>
              İlgilendiğiniz Hizmet <span className="text-red-500" aria-hidden="true">*</span>
            </label>
            <select
              id="service"
              name="service"
              required
              value={formData.service}
              onChange={handleChange}
              aria-invalid={!!errors.service}
              aria-describedby={errors.service ? "service-error" : undefined}
              className={cn(inputClasses, "bg-white", errors.service ? "border-red-300 focus:ring-red-500" : "border-stone-200", !formData.service && "text-stone-500")}
            >
              <option value="" disabled>Hizmet seçiniz</option>
              {services.map((s) => (
                <option key={s.slug} value={s.slug} className="text-stone-900">
                  {s.title}
                </option>
              ))}
            </select>
            {errors.service && (
              <p id="service-error" className={errorTextClasses}><AlertCircle className="h-3.5 w-3.5" />{errors.service}</p>
            )}
          </div>
        </div>

        {!compact && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div>
              <label htmlFor="areaType" className={labelClasses}>
                Alan Türü <span className="text-stone-400 font-normal">(İsteğe bağlı)</span>
              </label>
              <select
                id="areaType"
                name="areaType"
                value={formData.areaType}
                onChange={handleChange}
                className={cn(inputClasses, "bg-white border-stone-200", !formData.areaType && "text-stone-500")}
              >
                <option value="" disabled>Alan türü seçiniz</option>
                {AREA_TYPES.map((t) => (
                  <option key={t} value={t} className="text-stone-900">
                    {t}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="estimatedArea" className={labelClasses}>
                Yaklaşık Alan <span className="text-stone-400 font-normal">(m², isteğe bağlı)</span>
              </label>
              <input
                id="estimatedArea"
                name="estimatedArea"
                type="number"
                inputMode="numeric"
                min="1"
                value={formData.estimatedArea}
                onChange={handleChange}
                placeholder="Örn: 150"
                aria-invalid={!!errors.estimatedArea}
                aria-describedby={errors.estimatedArea ? "estimatedArea-error" : undefined}
                className={cn(inputClasses, errors.estimatedArea ? "border-red-300 focus:ring-red-500" : "border-stone-200")}
              />
              {errors.estimatedArea && (
                <p id="estimatedArea-error" className={errorTextClasses}><AlertCircle className="h-3.5 w-3.5" />{errors.estimatedArea}</p>
              )}
            </div>
          </div>
        )}

        <div>
          <label htmlFor="message" className={labelClasses}>
            Kısa Açıklama <span className="text-red-500" aria-hidden="true">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            required
            value={formData.message}
            onChange={handleChange}
            placeholder="Bahçenizin mevcut durumu ve taleplerinizden kısaca bahsedin..."
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? "message-error" : undefined}
            className={cn(inputClasses, "resize-y min-h-[100px]", errors.message ? "border-red-300 focus:ring-red-500" : "border-stone-200")}
          />
          {errors.message && (
            <p id="message-error" className={errorTextClasses}><AlertCircle className="h-3.5 w-3.5" />{errors.message}</p>
          )}
        </div>

        <div className="pt-2">
          <div className="flex items-start gap-3">
            <div className="flex h-6 items-center">
              <input
                id="consent"
                name="consent"
                type="checkbox"
                required
                checked={formData.consent}
                onChange={handleChange}
                aria-invalid={!!errors.consent}
                aria-describedby={errors.consent ? "consent-error" : undefined}
                className="h-5 w-5 rounded border-stone-300 text-forest focus:ring-forest accent-forest cursor-pointer"
              />
            </div>
            <label htmlFor="consent" className="text-sm leading-relaxed text-stone-600 cursor-pointer">
              Girdiğim bilgilerin WhatsApp üzerinden Royal Peyzaj ile paylaşılacağını biliyorum. <span className="text-red-500" aria-hidden="true">*</span>
            </label>
          </div>
          {errors.consent && (
            <p id="consent-error" className={cn(errorTextClasses, "ml-8")}><AlertCircle className="h-3.5 w-3.5" />{errors.consent}</p>
          )}
        </div>

        <div className="pt-4">
          <button
            type="submit"
            disabled={status === "submitting"}
            className="flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded bg-[#25D366] px-6 py-3 text-base font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#1EBE5A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2 disabled:opacity-70 disabled:cursor-not-allowed sm:w-auto sm:px-10"
          >
            {status === "submitting" ? (
              <>
                <span className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" aria-hidden="true" />
                Hazırlanıyor…
              </>
            ) : (
              <>
                <Send className="h-5 w-5" aria-hidden="true" />
                WhatsApp&apos;tan Teklif İste
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
