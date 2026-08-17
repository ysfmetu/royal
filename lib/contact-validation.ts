export interface ValidationErrors {
  fullName?: string;
  phone?: string;
  district?: string;
  service?: string;
  estimatedArea?: string;
  message?: string;
  consent?: string;
}

export function validatePhone(phone: string): boolean {
  // Remove all spaces, dashes, parentheses
  const cleaned = phone.replace(/[\s\-\(\)]/g, "");
  
  // Allow formats: 05xx..., 5xx..., +905xx...
  const phoneRegex = /^(?:\+90|0)?5\d{9}$/;
  return phoneRegex.test(cleaned);
}

export function validateForm(formData: {
  fullName: string;
  phone: string;
  district: string;
  service: string;
  estimatedArea?: string;
  message: string;
  consent: boolean;
}, validServiceSlugs: string[]): ValidationErrors {
  const errors: ValidationErrors = {};

  const name = formData.fullName.trim();
  if (!name) {
    errors.fullName = "Ad Soyad zorunludur.";
  } else if (name.length < 2) {
    errors.fullName = "Ad Soyad en az 2 karakter olmalıdır.";
  } else if (name.length > 100) {
    errors.fullName = "Ad Soyad çok uzun.";
  }

  const phone = formData.phone.trim();
  if (!phone) {
    errors.phone = "Telefon numarası zorunludur.";
  } else if (!validatePhone(phone)) {
    errors.phone = "Lütfen geçerli bir Türkiye cep telefonu numarası girin.";
  }

  if (!formData.district) {
    errors.district = "Lütfen bir ilçe seçin.";
  }

  if (!formData.service) {
    errors.service = "Lütfen ilgilendiğiniz hizmeti seçin.";
  } else if (!validServiceSlugs.includes(formData.service)) {
    errors.service = "Geçersiz hizmet seçimi.";
  }

  if (formData.estimatedArea) {
    const area = Number(formData.estimatedArea);
    if (isNaN(area) || area <= 0) {
      errors.estimatedArea = "Geçerli bir pozitif sayı girin.";
    } else if (area > 100000) {
      errors.estimatedArea = "Alan çok büyük.";
    }
  }

  const message = formData.message.trim();
  if (!message) {
    errors.message = "Kısa açıklama zorunludur.";
  } else if (message.length < 10) {
    errors.message = "Lütfen en az 10 karakterlik bir açıklama girin.";
  } else if (message.length > 2000) {
    errors.message = "Açıklama çok uzun (Maksimum 2000 karakter).";
  }

  if (!formData.consent) {
    errors.consent = "Lütfen iletişim onayını kabul edin.";
  }

  return errors;
}
