import { MediaCategorySlug } from "./media-categories";

export type ProjectType =
  | "Villa Bahçesi"
  | "Bahçe Yenileme"
  | "Peyzaj Tasarım ve Uygulama"
  | "Sulama ve Çim Uygulaması"
  | "Site ve Konut"
  | "Ticari Alan"
  | "Kurumsal Alan"
  | "Park ve Kamu Alanı"
  | "Teras ve Balkon"
  | "İç Mekân";

export interface ProjectLocation {
  district: string;
  city: string;
}

export interface ProjectGalleryImage {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  categories: MediaCategorySlug[];
}

export interface ProjectHighlight {
  title: string;
  description: string;
}

export interface ProjectSEO {
  title: string;
  description: string;
}

export interface ProjectVideo {
  src: string;
  poster: string;
  title: string;
  description?: string;
  width: number;
  height: number;
  duration?: number;
  categories: MediaCategorySlug[];
}

export interface Project {
  id: string; // Backward compatibility
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  locationInfo: ProjectLocation; // renamed to avoid conflict with existing location string
  location: string; // Backward compatibility
  projectType: ProjectType;
  category: string; // Backward compatibility
  serviceSlugs: string[];
  coverImage: string;
  image: string; // Backward compatibility
  imageAlt: string; // Backward compatibility
  href: string; // Backward compatibility
  gallery: ProjectGalleryImage[];
  videos?: ProjectVideo[];
  highlights: ProjectHighlight[];
  scope: string[];
  isRepresentative: boolean;
  featured: boolean;
  seo: ProjectSEO;
}

export const projects: Project[] = [
  {
    "id": "cankaya-bahce-yenileme",
    "slug": "cankaya-bahce-yenileme",
    "title": "Çankaya Bahçe Yenileme",
    "shortDescription": "Çankaya bölgesinde tamamladığımız bahçe yenileme projesi.",
    "description": "Ankara Çankaya ilçesinde hayata geçirdiğimiz bahçe yenileme projemizde, estetik ve işlevselliği ön planda tuttuk. Proje kapsamında bitkisel ve yapısal peyzaj uygulamaları profesyonel ekibimiz tarafından tamamlanmıştır. Kullanılan malzemeler ve bitkiler bölgenin iklim koşullarına uygun olarak seçilmiştir.",
    "locationInfo": {
      "district": "Çankaya",
      "city": "Ankara"
    },
    "location": "Çankaya, Ankara",
    "projectType": "Peyzaj Tasarım ve Uygulama",
    "category": "Peyzaj Tasarım ve Uygulama",
    "serviceSlugs": [],
    "coverImage": "/images/projects/cankaya-bahce-yenileme/cankaya-bahce-yenileme-1.jpeg",
    "image": "/images/projects/cankaya-bahce-yenileme/cankaya-bahce-yenileme-1.jpeg",
    "imageAlt": "Çankaya Bahçe Yenileme peyzaj uygulaması",
    "href": "/projeler/cankaya-bahce-yenileme",
    "gallery": [
      {
        "src": "/images/projects/cankaya-bahce-yenileme/cankaya-bahce-yenileme-1.jpeg",
        "alt": "Çankaya Bahçe Yenileme projesi detay görünümü 1",
        "categories": []
      },
      {
        "src": "/images/projects/cankaya-bahce-yenileme/cankaya-bahce-yenileme-2.jpeg",
        "alt": "Çankaya Bahçe Yenileme projesi detay görünümü 2",
        "categories": []
      },
      {
        "src": "/images/projects/cankaya-bahce-yenileme/cankaya-bahce-yenileme-3.jpeg",
        "alt": "Çankaya Bahçe Yenileme projesi detay görünümü 3",
        "categories": []
      },
      {
        "src": "/images/projects/cankaya-bahce-yenileme/cankaya-bahce-yenileme-4.jpeg",
        "alt": "Çankaya Bahçe Yenileme projesi detay görünümü 4",
        "categories": []
      },
      {
        "src": "/images/projects/cankaya-bahce-yenileme/cankaya-bahce-yenileme-5.jpeg",
        "alt": "Çankaya Bahçe Yenileme projesi detay görünümü 5",
        "categories": []
      },
      {
        "src": "/images/projects/cankaya-bahce-yenileme/cankaya-bahce-yenileme-6.jpeg",
        "alt": "Çankaya Bahçe Yenileme projesi detay görünümü 6",
        "categories": []
      },
      {
        "src": "/images/projects/cankaya-bahce-yenileme/cankaya-bahce-yenileme-7.jpeg",
        "alt": "Çankaya Bahçe Yenileme projesi detay görünümü 7",
        "categories": []
      },
      {
        "src": "/images/projects/cankaya-bahce-yenileme/cankaya-bahce-yenileme-8.jpeg",
        "alt": "Çankaya Bahçe Yenileme projesi detay görünümü 8",
        "categories": []
      },
      {
        "src": "/images/projects/cankaya-bahce-yenileme/cankaya-bahce-yenileme-9.jpeg",
        "alt": "Çankaya Bahçe Yenileme projesi detay görünümü 9",
        "categories": []
      },
      {
        "src": "/images/projects/cankaya-bahce-yenileme/cankaya-bahce-yenileme-10.jpeg",
        "alt": "Çankaya Bahçe Yenileme projesi detay görünümü 10",
        "categories": []
      }
    ],
    "highlights": [
      {
        "title": "Bölgeye Uygunluk",
        "description": "Ankara iklimine en uygun bitki ve materyaller kullanıldı."
      },
      {
        "title": "Kaliteli İşçilik",
        "description": "Yapısal ve bitkisel uygulamalar uzman ekibimizce yapıldı."
      }
    ],
    "scope": [
      "Alan planlaması",
      "Bitkisel peyzaj",
      "Sert zemin"
    ],
    "isRepresentative": false,
    "featured": true,
    "seo": {
      "title": "Çankaya Bahçe Yenileme | Royal Peyzaj",
      "description": "Ankara Çankaya bölgesinde tamamladığımız bahçe yenileme peyzaj projesi."
    }
  },
  {
    "id": "cankaya-havuz-ve-cevre-duzenleme",
    "slug": "cankaya-havuz-ve-cevre-duzenleme",
    "title": "Çankaya Havuz ve Çevre Düzenleme",
    "shortDescription": "Çankaya bölgesinde tamamladığımız havuz ve çevre düzenleme projesi.",
    "description": "Ankara Çankaya ilçesinde hayata geçirdiğimiz havuz ve çevre düzenleme projemizde, estetik ve işlevselliği ön planda tuttuk. Proje kapsamında bitkisel ve yapısal peyzaj uygulamaları profesyonel ekibimiz tarafından tamamlanmıştır. Kullanılan malzemeler ve bitkiler bölgenin iklim koşullarına uygun olarak seçilmiştir.",
    "locationInfo": {
      "district": "Çankaya",
      "city": "Ankara"
    },
    "location": "Çankaya, Ankara",
    "projectType": "Peyzaj Tasarım ve Uygulama",
    "category": "Peyzaj Tasarım ve Uygulama",
    "serviceSlugs": [
      "yuzme-havuzu"
    ],
    "coverImage": "/images/projects/cankaya-havuz-ve-cevre-duzenleme/cankaya-havuz-ve-cevre-duzenleme-1.jpeg",
    "image": "/images/projects/cankaya-havuz-ve-cevre-duzenleme/cankaya-havuz-ve-cevre-duzenleme-1.jpeg",
    "imageAlt": "Çankaya Havuz ve Çevre Düzenleme peyzaj uygulaması",
    "href": "/projeler/cankaya-havuz-ve-cevre-duzenleme",
    "gallery": [
      {
        "src": "/images/projects/cankaya-havuz-ve-cevre-duzenleme/cankaya-havuz-ve-cevre-duzenleme-1.jpeg",
        "alt": "Çankaya Havuz ve Çevre Düzenleme projesi detay görünümü 1",
        "categories": []
      },
      {
        "src": "/images/projects/cankaya-havuz-ve-cevre-duzenleme/cankaya-havuz-ve-cevre-duzenleme-2.jpeg",
        "alt": "Çankaya Havuz ve Çevre Düzenleme projesi detay görünümü 2",
        "categories": []
      },
      {
        "src": "/images/projects/cankaya-havuz-ve-cevre-duzenleme/cankaya-havuz-ve-cevre-duzenleme-3.jpeg",
        "alt": "Çankaya Havuz ve Çevre Düzenleme projesi detay görünümü 3",
        "categories": []
      },
      {
        "src": "/images/projects/cankaya-havuz-ve-cevre-duzenleme/cankaya-havuz-ve-cevre-duzenleme-4.jpeg",
        "alt": "Çankaya Havuz ve Çevre Düzenleme projesi detay görünümü 4",
        "categories": []
      },
      {
        "src": "/images/projects/cankaya-havuz-ve-cevre-duzenleme/cankaya-havuz-ve-cevre-duzenleme-5.jpeg",
        "alt": "Çankaya Havuz ve Çevre Düzenleme projesi detay görünümü 5",
        "categories": []
      },
      {
        "src": "/images/projects/cankaya-havuz-ve-cevre-duzenleme/cankaya-havuz-ve-cevre-duzenleme-6.jpeg",
        "alt": "Çankaya Havuz ve Çevre Düzenleme projesi detay görünümü 6",
        "categories": []
      },
      {
        "src": "/images/projects/cankaya-havuz-ve-cevre-duzenleme/cankaya-havuz-ve-cevre-duzenleme-7.jpeg",
        "alt": "Çankaya Havuz ve Çevre Düzenleme projesi detay görünümü 7",
        "categories": []
      },
      {
        "src": "/images/projects/cankaya-havuz-ve-cevre-duzenleme/cankaya-havuz-ve-cevre-duzenleme-8.jpeg",
        "alt": "Çankaya Havuz ve Çevre Düzenleme projesi detay görünümü 8",
        "categories": []
      }
    ],
    "videos": [
      {
        "src": "/videos/projects/cankaya-havuz-ve-cevre-duzenleme/havuz-cevre-duzenleme-video-01.mp4",
        "poster": "/images/projects/cankaya-havuz-ve-cevre-duzenleme/video-posters/havuz-cevre-duzenleme-video-01-poster.jpg",
        "title": "Çankaya Havuz Uygulaması",
        "description": "Havuz ve çevre düzenlemesinin tamamlanmış halinden bir görünüm.",
        "width": 1920,
        "height": 1080,
        "duration": 51.345,
        "categories": []
      }
    ],
    "highlights": [
      {
        "title": "Bölgeye Uygunluk",
        "description": "Ankara iklimine en uygun bitki ve materyaller kullanıldı."
      },
      {
        "title": "Kaliteli İşçilik",
        "description": "Yapısal ve bitkisel uygulamalar uzman ekibimizce yapıldı."
      }
    ],
    "scope": [
      "Alan planlaması",
      "Bitkisel peyzaj",
      "Sert zemin"
    ],
    "isRepresentative": false,
    "featured": true,
    "seo": {
      "title": "Çankaya Havuz ve Çevre Düzenleme | Royal Peyzaj",
      "description": "Ankara Çankaya bölgesinde tamamladığımız havuz ve çevre düzenleme peyzaj projesi."
    }
  },
  {
    "id": "cankaya-yuruyus-yolu-bakim",
    "slug": "cankaya-yuruyus-yolu-bakim",
    "title": "Çankaya Yürüyüş Yolu ve Bahçe Bakımı ",
    "shortDescription": "Çankaya bölgesinde tamamladığımız yürüyüş yolu ve bahçe bakımı  projesi.",
    "description": "Ankara Çankaya ilçesinde hayata geçirdiğimiz yürüyüş yolu ve bahçe bakımı  projemizde, estetik ve işlevselliği ön planda tuttuk. Proje kapsamında bitkisel ve yapısal peyzaj uygulamaları profesyonel ekibimiz tarafından tamamlanmıştır. Kullanılan malzemeler ve bitkiler bölgenin iklim koşullarına uygun olarak seçilmiştir.",
    "locationInfo": {
      "district": "Çankaya",
      "city": "Ankara"
    },
    "location": "Çankaya, Ankara",
    "projectType": "Peyzaj Tasarım ve Uygulama",
    "category": "Peyzaj Tasarım ve Uygulama",
    "serviceSlugs": [],
    "coverImage": "/images/projects/cankaya-yuruyus-yolu-bakim/cankaya-yuruyus-yolu-bakim-1.jpeg",
    "image": "/images/projects/cankaya-yuruyus-yolu-bakim/cankaya-yuruyus-yolu-bakim-1.jpeg",
    "imageAlt": "Çankaya Yürüyüş Yolu ve Bahçe Bakımı  peyzaj uygulaması",
    "href": "/projeler/cankaya-yuruyus-yolu-bakim",
    "gallery": [
      {
        "src": "/images/projects/cankaya-yuruyus-yolu-bakim/cankaya-yuruyus-yolu-bakim-1.jpeg",
        "alt": "Çankaya Yürüyüş Yolu ve Bahçe Bakımı  projesi detay görünümü 1",
        "categories": []
      },
      {
        "src": "/images/projects/cankaya-yuruyus-yolu-bakim/cankaya-yuruyus-yolu-bakim-2.jpeg",
        "alt": "Çankaya Yürüyüş Yolu ve Bahçe Bakımı  projesi detay görünümü 2",
        "categories": []
      },
      {
        "src": "/images/projects/cankaya-yuruyus-yolu-bakim/cankaya-yuruyus-yolu-bakim-3.jpeg",
        "alt": "Çankaya Yürüyüş Yolu ve Bahçe Bakımı  projesi detay görünümü 3",
        "categories": []
      },
      {
        "src": "/images/projects/cankaya-yuruyus-yolu-bakim/cankaya-yuruyus-yolu-bakim-4.jpeg",
        "alt": "Çankaya Yürüyüş Yolu ve Bahçe Bakımı  projesi detay görünümü 4",
        "categories": []
      },
      {
        "src": "/images/projects/cankaya-yuruyus-yolu-bakim/cankaya-yuruyus-yolu-bakim-5.jpeg",
        "alt": "Çankaya Yürüyüş Yolu ve Bahçe Bakımı  projesi detay görünümü 5",
        "categories": []
      },
      {
        "src": "/images/projects/cankaya-yuruyus-yolu-bakim/cankaya-yuruyus-yolu-bakim-6.jpeg",
        "alt": "Çankaya Yürüyüş Yolu ve Bahçe Bakımı  projesi detay görünümü 6",
        "categories": []
      },
      {
        "src": "/images/projects/cankaya-yuruyus-yolu-bakim/cankaya-yuruyus-yolu-bakim-7.jpeg",
        "alt": "Çankaya Yürüyüş Yolu ve Bahçe Bakımı  projesi detay görünümü 7",
        "categories": []
      },
      {
        "src": "/images/projects/cankaya-yuruyus-yolu-bakim/cankaya-yuruyus-yolu-bakim-8.jpeg",
        "alt": "Çankaya Yürüyüş Yolu ve Bahçe Bakımı  projesi detay görünümü 8",
        "categories": []
      },
      {
        "src": "/images/projects/cankaya-yuruyus-yolu-bakim/cankaya-yuruyus-yolu-bakim-9.jpeg",
        "alt": "Çankaya Yürüyüş Yolu ve Bahçe Bakımı  projesi detay görünümü 9",
        "categories": []
      }
    ],
    "highlights": [
      {
        "title": "Bölgeye Uygunluk",
        "description": "Ankara iklimine en uygun bitki ve materyaller kullanıldı."
      },
      {
        "title": "Kaliteli İşçilik",
        "description": "Yapısal ve bitkisel uygulamalar uzman ekibimizce yapıldı."
      }
    ],
    "scope": [
      "Alan planlaması",
      "Bitkisel peyzaj",
      "Sert zemin"
    ],
    "isRepresentative": false,
    "featured": true,
    "seo": {
      "title": "Çankaya Yürüyüş Yolu ve Bahçe Bakımı  | Royal Peyzaj",
      "description": "Ankara Çankaya bölgesinde tamamladığımız yürüyüş yolu ve bahçe bakımı  peyzaj projesi."
    }
  },
  {
    "id": "cankaya-dis-cephe-kilit-tasi",
    "slug": "cankaya-dis-cephe-kilit-tasi",
    "title": "Çankaya Dış Cephe Kilit Taşı",
    "shortDescription": "Çankaya bölgesinde tamamladığımız dış cephe kilit taşı projesi.",
    "description": "Ankara Çankaya ilçesinde hayata geçirdiğimiz dış cephe kilit taşı projemizde, estetik ve işlevselliği ön planda tuttuk. Proje kapsamında bitkisel ve yapısal peyzaj uygulamaları profesyonel ekibimiz tarafından tamamlanmıştır. Kullanılan malzemeler ve bitkiler bölgenin iklim koşullarına uygun olarak seçilmiştir.",
    "locationInfo": {
      "district": "Çankaya",
      "city": "Ankara"
    },
    "location": "Çankaya, Ankara",
    "projectType": "Peyzaj Tasarım ve Uygulama",
    "category": "Peyzaj Tasarım ve Uygulama",
    "serviceSlugs": [
      "dis-cephe",
      "kilit-tasi"
    ],
    "coverImage": "/images/projects/cankaya-dis-cephe-kilit-tasi/cankaya-dis-cephe-kilit-tasi-1.jpeg",
    "image": "/images/projects/cankaya-dis-cephe-kilit-tasi/cankaya-dis-cephe-kilit-tasi-1.jpeg",
    "imageAlt": "Çankaya Dış Cephe Kilit Taşı peyzaj uygulaması",
    "href": "/projeler/cankaya-dis-cephe-kilit-tasi",
    "gallery": [
      {
        "src": "/images/projects/cankaya-dis-cephe-kilit-tasi/cankaya-dis-cephe-kilit-tasi-1.jpeg",
        "alt": "Çankaya Dış Cephe Kilit Taşı projesi detay görünümü 1",
        "categories": []
      },
      {
        "src": "/images/projects/cankaya-dis-cephe-kilit-tasi/cankaya-dis-cephe-kilit-tasi-2.jpeg",
        "alt": "Çankaya Dış Cephe Kilit Taşı projesi detay görünümü 2",
        "categories": []
      },
      {
        "src": "/images/projects/cankaya-dis-cephe-kilit-tasi/cankaya-dis-cephe-kilit-tasi-3.jpeg",
        "alt": "Çankaya Dış Cephe Kilit Taşı projesi detay görünümü 3",
        "categories": []
      },
      {
        "src": "/images/projects/cankaya-dis-cephe-kilit-tasi/cankaya-dis-cephe-kilit-tasi-4.jpeg",
        "alt": "Çankaya Dış Cephe Kilit Taşı projesi detay görünümü 4",
        "categories": []
      },
      {
        "src": "/images/projects/cankaya-dis-cephe-kilit-tasi/cankaya-dis-cephe-kilit-tasi-5.jpeg",
        "alt": "Çankaya Dış Cephe Kilit Taşı projesi detay görünümü 5",
        "categories": []
      },
      {
        "src": "/images/projects/cankaya-dis-cephe-kilit-tasi/cankaya-dis-cephe-kilit-tasi-6.jpeg",
        "alt": "Çankaya Dış Cephe Kilit Taşı projesi detay görünümü 6",
        "categories": []
      },
      {
        "src": "/images/projects/cankaya-dis-cephe-kilit-tasi/cankaya-dis-cephe-kilit-tasi-7.jpeg",
        "alt": "Çankaya Dış Cephe Kilit Taşı projesi detay görünümü 7",
        "categories": []
      },
      {
        "src": "/images/projects/cankaya-dis-cephe-kilit-tasi/cankaya-dis-cephe-kilit-tasi-8.jpeg",
        "alt": "Çankaya Dış Cephe Kilit Taşı projesi detay görünümü 8",
        "categories": []
      },
      {
        "src": "/images/projects/cankaya-dis-cephe-kilit-tasi/cankaya-dis-cephe-kilit-tasi-9.jpeg",
        "alt": "Çankaya Dış Cephe Kilit Taşı projesi detay görünümü 9",
        "categories": []
      },
      {
        "src": "/images/projects/cankaya-dis-cephe-kilit-tasi/cankaya-dis-cephe-kilit-tasi-10.jpeg",
        "alt": "Çankaya Dış Cephe Kilit Taşı projesi detay görünümü 10",
        "categories": []
      },
      {
        "src": "/images/projects/cankaya-dis-cephe-kilit-tasi/cankaya-dis-cephe-kilit-tasi-11.jpeg",
        "alt": "Çankaya Dış Cephe Kilit Taşı projesi detay görünümü 11",
        "categories": []
      },
      {
        "src": "/images/projects/cankaya-dis-cephe-kilit-tasi/cankaya-dis-cephe-kilit-tasi-12.jpeg",
        "alt": "Çankaya Dış Cephe Kilit Taşı projesi detay görünümü 12",
        "categories": []
      },
      {
        "src": "/images/projects/cankaya-dis-cephe-kilit-tasi/cankaya-dis-cephe-kilit-tasi-13.jpeg",
        "alt": "Çankaya Dış Cephe Kilit Taşı projesi detay görünümü 13",
        "categories": []
      }
    ],
    "highlights": [
      {
        "title": "Bölgeye Uygunluk",
        "description": "Ankara iklimine en uygun bitki ve materyaller kullanıldı."
      },
      {
        "title": "Kaliteli İşçilik",
        "description": "Yapısal ve bitkisel uygulamalar uzman ekibimizce yapıldı."
      }
    ],
    "scope": [
      "Alan planlaması",
      "Bitkisel peyzaj",
      "Sert zemin"
    ],
    "isRepresentative": false,
    "featured": true,
    "seo": {
      "title": "Çankaya Dış Cephe Kilit Taşı | Royal Peyzaj",
      "description": "Ankara Çankaya bölgesinde tamamladığımız dış cephe kilit taşı peyzaj projesi."
    }
  },
  {
    "id": "cankaya-villa-bahcesi",
    "slug": "cankaya-villa-bahcesi",
    "title": "Çankaya Villa Bahçesi",
    "shortDescription": "Çankaya bölgesinde tamamladığımız villa bahçesi projesi.",
    "description": "Ankara Çankaya ilçesinde hayata geçirdiğimiz villa bahçesi projemizde, estetik ve işlevselliği ön planda tuttuk. Proje kapsamında bitkisel ve yapısal peyzaj uygulamaları profesyonel ekibimiz tarafından tamamlanmıştır. Kullanılan malzemeler ve bitkiler bölgenin iklim koşullarına uygun olarak seçilmiştir.",
    "locationInfo": {
      "district": "Çankaya",
      "city": "Ankara"
    },
    "location": "Çankaya, Ankara",
    "projectType": "Peyzaj Tasarım ve Uygulama",
    "category": "Peyzaj Tasarım ve Uygulama",
    "serviceSlugs": [
      "yuzme-havuzu"
    ],
    "coverImage": "/images/projects/cankaya-villa-bahcesi/cankaya-villa-bahcesi-1.jpeg",
    "image": "/images/projects/cankaya-villa-bahcesi/cankaya-villa-bahcesi-1.jpeg",
    "imageAlt": "Çankaya Villa Bahçesi peyzaj uygulaması",
    "href": "/projeler/cankaya-villa-bahcesi",
    "gallery": [
      {
        "src": "/images/projects/cankaya-villa-bahcesi/cankaya-villa-bahcesi-1.jpeg",
        "alt": "Çankaya Villa Bahçesi projesi detay görünümü 1",
        "categories": []
      },
      {
        "src": "/images/projects/cankaya-villa-bahcesi/cankaya-villa-bahcesi-2.jpeg",
        "alt": "Çankaya Villa Bahçesi projesi detay görünümü 2",
        "categories": []
      },
      {
        "src": "/images/projects/cankaya-villa-bahcesi/cankaya-villa-bahcesi-3.jpeg",
        "alt": "Çankaya Villa Bahçesi projesi detay görünümü 3",
        "categories": []
      },
      {
        "src": "/images/projects/cankaya-villa-bahcesi/cankaya-villa-bahcesi-4.jpeg",
        "alt": "Çankaya Villa Bahçesi projesi detay görünümü 4",
        "categories": []
      },
      {
        "src": "/images/projects/cankaya-villa-bahcesi/cankaya-villa-bahcesi-5.jpeg",
        "alt": "Çankaya Villa Bahçesi projesi detay görünümü 5",
        "categories": []
      },
      {
        "src": "/images/projects/cankaya-villa-bahcesi/cankaya-villa-bahcesi-6.jpeg",
        "alt": "Çankaya Villa Bahçesi projesi detay görünümü 6",
        "categories": []
      },
      {
        "src": "/images/projects/cankaya-villa-bahcesi/cankaya-villa-bahcesi-7.jpeg",
        "alt": "Çankaya Villa Bahçesi projesi detay görünümü 7",
        "categories": []
      },
      {
        "src": "/images/projects/cankaya-villa-bahcesi/cankaya-villa-bahcesi-8.jpeg",
        "alt": "Çankaya Villa Bahçesi projesi detay görünümü 8",
        "categories": []
      }
    ],
    "videos": [
      {
        "src": "/videos/projects/cankaya-villa-bahcesi/villa-bahcesi-video-01.mp4",
        "poster": "/images/projects/cankaya-villa-bahcesi/video-posters/villa-bahcesi-video-01-poster.jpg",
        "title": "Villa Bahçesi ve Havuz (1)",
        "description": "Villa bahçesi çevre düzenlemesi uygulaması detayları.",
        "width": 1920,
        "height": 1080,
        "duration": 27.898,
        "categories": []
      },
      {
        "src": "/videos/projects/cankaya-villa-bahcesi/villa-bahcesi-video-02.mp4",
        "poster": "/images/projects/cankaya-villa-bahcesi/video-posters/villa-bahcesi-video-02-poster.jpg",
        "title": "Villa Bahçesi ve Havuz (2)",
        "description": "Villa bahçesi genel peyzaj çalışması görünümü.",
        "width": 1920,
        "height": 1080,
        "duration": 21.232,
        "categories": []
      },
      {
        "src": "/videos/projects/cankaya-villa-bahcesi/villa-bahcesi-video-03.mp4",
        "poster": "/images/projects/cankaya-villa-bahcesi/video-posters/villa-bahcesi-video-03-poster.jpg",
        "title": "Villa Bahçesi ve Havuz (3)",
        "description": "Villanın etrafındaki bitkilendirme ve su öğesi.",
        "width": 1920,
        "height": 1080,
        "duration": 17.132,
        "categories": []
      }
    ],
    "highlights": [
      {
        "title": "Bölgeye Uygunluk",
        "description": "Ankara iklimine en uygun bitki ve materyaller kullanıldı."
      },
      {
        "title": "Kaliteli İşçilik",
        "description": "Yapısal ve bitkisel uygulamalar uzman ekibimizce yapıldı."
      }
    ],
    "scope": [
      "Alan planlaması",
      "Bitkisel peyzaj",
      "Sert zemin"
    ],
    "isRepresentative": false,
    "featured": true,
    "seo": {
      "title": "Çankaya Villa Bahçesi | Royal Peyzaj",
      "description": "Ankara Çankaya bölgesinde tamamladığımız villa bahçesi peyzaj projesi."
    }
  }
];
