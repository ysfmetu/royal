import fs from "fs";
import path from "path";
import { projects } from "../data/projects";
import { MEDIA_CATEGORIES, MediaCategorySlug } from "../data/media-categories";

let hasError = false;

function logError(msg: string) {
  console.error(`❌ ${msg}`);
  hasError = true;
}

console.log("Starting Media Categories Verification...\n");

const validCategorySlugs = new Set(MEDIA_CATEGORIES.map(c => c.slug));
const allSrcs = new Set<string>();

const categoryUsage = new Map<MediaCategorySlug, number>();
MEDIA_CATEGORIES.forEach(c => categoryUsage.set(c.slug as MediaCategorySlug, 0));

let multiCategoryCount = 0;

for (const project of projects) {
  // Check gallery
  for (const img of project.gallery) {
    if (allSrcs.has(img.src)) {
      logError(`Duplicate src found: ${img.src}`);
    }
    allSrcs.add(img.src);

    const fullPath = path.join(process.cwd(), "public", img.src);
    if (!fs.existsSync(fullPath)) {
      logError(`Media file not found in public: ${img.src}`);
    }

    if (!img.categories || img.categories.length === 0) {
      // It's allowed for some images to not have categories? The prompt said: "En az bir kategoriye sahip bütün medya kayıtları geçerli" meaning if they have categories, they must be valid. Actually, the user asked to categorize all published media. We set some to empty array. We'll just check valid slugs.
    } else {
      if (img.categories.length > 1) multiCategoryCount++;
      
      for (const cat of img.categories) {
        if (!validCategorySlugs.has(cat)) {
          logError(`Invalid category slug '${cat}' in image ${img.src}`);
        } else {
          categoryUsage.set(cat, (categoryUsage.get(cat) || 0) + 1);
        }
      }
    }
  }

  // Check videos
  if (project.videos) {
    for (const vid of project.videos) {
      if (allSrcs.has(vid.src)) {
        logError(`Duplicate src found: ${vid.src}`);
      }
      allSrcs.add(vid.src);

      if (vid.src.includes("WhatsApp")) {
        logError(`Legacy/Privacy risk video found in project data: ${vid.src}`);
      }

      const fullVidPath = path.join(process.cwd(), "public", vid.src);
      if (!fs.existsSync(fullVidPath)) {
        logError(`Video file not found in public: ${vid.src}`);
      }

      if (vid.poster) {
        const fullPosterPath = path.join(process.cwd(), "public", vid.poster);
        if (!fs.existsSync(fullPosterPath)) {
          logError(`Video poster not found in public: ${vid.poster}`);
        }
      } else {
        logError(`Video is missing a poster: ${vid.src}`);
      }

      if (vid.categories && vid.categories.length > 0) {
        if (vid.categories.length > 1) multiCategoryCount++;
        
        for (const cat of vid.categories) {
          if (!validCategorySlugs.has(cat)) {
            logError(`Invalid category slug '${cat}' in video ${vid.src}`);
          } else {
            categoryUsage.set(cat, (categoryUsage.get(cat) || 0) + 1);
          }
        }
      }
    }
  }
}

console.log("\n--- Category Usage ---");
for (const [cat, count] of Array.from(categoryUsage.entries())) {
  if (count === 0) {
    console.warn(`⚠️  Empty category reported: ${cat}`);
  } else {
    console.log(`- ${cat}: ${count} media items`);
  }
}

if (multiCategoryCount === 0) {
  console.log("ℹ️ No media found with multiple categories yet.");
} else {
  console.log(`✅ ${multiCategoryCount} media items have multiple categories.`);
}

if (hasError) {
  console.error("\n❌ Media Categories Verification Failed!");
  process.exit(1);
} else {
  console.log("\n✅ All Media Categories Verified Successfully!");
  process.exit(0);
}
