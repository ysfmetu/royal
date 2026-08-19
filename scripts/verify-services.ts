import { services } from "../data/services";
import { MEDIA_CATEGORIES } from "../data/media-categories";
import { projects } from "../data/projects";

const NEW_SERVICE_SLUGS = [
  "yuzme-havuzu",
  "selale",
  "yapay-kaya",
  "dis-cephe",
  "kilit-tasi",
  "bordur-tasi"
];

let hasErrors = false;

console.log("Verifying services data...");

// 1. Check if services.ts only contains the exactly 6 new services
const currentSlugs = services.map(s => s.slug);
for (const slug of NEW_SERVICE_SLUGS) {
  if (!currentSlugs.includes(slug as typeof currentSlugs[number])) {
    console.error(`❌ Missing expected service: ${slug}`);
    hasErrors = true;
  }
}
if (services.length !== 6) {
  console.error(`❌ Expected exactly 6 services, but found ${services.length}`);
  hasErrors = true;
}

// 2. Check if all services map correctly to media categories
for (const service of services) {
  const categoryExists = MEDIA_CATEGORIES.some(c => c.slug === service.slug);
  if (!categoryExists) {
    console.error(`❌ Service slug ${service.slug} does not exist in MEDIA_CATEGORIES`);
    hasErrors = true;
  }
}

// 3. Check projects to ensure they don't use old service slugs
for (const project of projects) {
  for (const slug of project.serviceSlugs) {
    if (!NEW_SERVICE_SLUGS.includes(slug)) {
      console.error(`❌ Project ${project.slug} contains invalid service slug: ${slug}`);
      hasErrors = true;
    }
  }
}

if (hasErrors) {
  console.error("❌ Services verification failed.");
  process.exit(1);
} else {
  console.log("✅ Services verification passed.");
  process.exit(0);
}
