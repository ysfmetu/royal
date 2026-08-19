import fs from 'fs';
import path from 'path';
import { generatedMediaIndex } from '../data/generated/media-index';
import { projects } from '../data/projects';

const MEDIA_ROOT = path.join(process.cwd(), 'content', 'media');
const GENERATED_PUBLIC_ROOT = path.join(process.cwd(), 'public', 'media', 'generated');
const MANIFEST_PATH = path.join(process.cwd(), 'data', 'generated', 'media-manifest.json');

const categories = ['yuzme-havuzu', 'selale', 'yapay-kaya', 'dis-cephe', 'kilit-tasi', 'bordur-tasi'];
let hasError = false;

function verify() {
  console.log("Starting Generated Media Verification...\n");

  // 1. Dizinlerin varlığı
  for (const cat of categories) {
    if (!fs.existsSync(path.join(MEDIA_ROOT, cat))) {
      console.error(`❌ Category directory missing: content/media/${cat}`);
      hasError = true;
    }
  }

  // 2. Manifest kontrolü
  let manifest: Record<string, string> = {};
  if (!fs.existsSync(MANIFEST_PATH)) {
    console.error("❌ media-manifest.json missing.");
    hasError = true;
  } else {
    manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));
  }

  const existingProjectSlugs = new Set(projects.map(p => p.slug));

  // 3. İndeks kayıtlarının kontrolü
  for (const media of generatedMediaIndex) {
    // Public dosya var mı?
    const publicFullPath = path.join(process.cwd(), 'public', media.src);
    if (!fs.existsSync(publicFullPath)) {
      console.error(`❌ Generated file missing: ${media.src}`);
      hasError = true;
    }

    // projectSlug doğruluğu
    if (media.projectSlug && !existingProjectSlugs.has(media.projectSlug)) {
      console.error(`❌ Invalid projectSlug in index: ${media.projectSlug}`);
      hasError = true;
    }

    // Video poster kontrolü
    if (media.type === 'video' && media.poster) {
      const posterPath = path.join(process.cwd(), 'public', media.poster);
      if (!fs.existsSync(posterPath)) {
        console.error(`❌ Video poster file missing: ${media.poster}`);
        hasError = true;
      }
    }
  }

  // 4. İndeks ve Manifest uyumu ile Public klasörü uyumu
  const publicFiles = fs.existsSync(GENERATED_PUBLIC_ROOT) ? fs.readdirSync(GENERATED_PUBLIC_ROOT) : [];
  const manifestValues = new Set(Object.values(manifest));

  for (const file of publicFiles) {
    if (!manifestValues.has(file)) {
      console.error(`❌ Orphaned file found in generated public dir: ${file}`);
      hasError = true;
    }
  }

  for (const media of generatedMediaIndex) {
    const fileName = path.basename(media.src);
    if (!manifestValues.has(fileName)) {
      console.error(`❌ Index contains file not in manifest: ${fileName}`);
      hasError = true;
    }
  }

  // 5. Boş kategorileri raporla
  const usedCategories = new Set<string>();
  generatedMediaIndex.forEach(m => m.categories.forEach(c => usedCategories.add(c)));

  for (const cat of categories) {
    if (!usedCategories.has(cat)) {
      console.log(`⚠️  Empty category: ${cat}`);
    }
  }

  if (hasError) {
    console.error("\n❌ Media verification failed!");
    process.exit(1);
  } else {
    console.log("\n✅ All media verification checks passed successfully!");
    process.exit(0);
  }
}

verify();
