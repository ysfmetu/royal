import json

with open('new_projects.json', 'r', encoding='utf-8') as f:
    projects_data = json.load(f)

# Format JSON string properly for TS (replace True/False, add export const projects)
json_str = json.dumps(projects_data, ensure_ascii=False, indent=2)

ts_content = f"""export type ProjectType =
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

export interface ProjectLocation {{
  district: string;
  city: string;
}}

export interface ProjectGalleryImage {{
  src: string;
  alt: string;
  width?: number;
  height?: number;
}}

export interface ProjectHighlight {{
  title: string;
  description: string;
}}

export interface ProjectSEO {{
  title: string;
  description: string;
}}

export interface Project {{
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
  highlights: ProjectHighlight[];
  scope: string[];
  isRepresentative: boolean;
  featured: boolean;
  seo: ProjectSEO;
}}

export const projects: Project[] = {json_str};
"""

with open('data/projects.ts', 'w', encoding='utf-8') as f:
    f.write(ts_content)
