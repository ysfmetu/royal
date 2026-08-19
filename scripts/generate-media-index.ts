import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { projects } from '../data/projects';

const MEDIA_ROOT = path.join(process.cwd(), 'content', 'media');
const GENERATED_PUBLIC_ROOT = path.join(process.cwd(), 'public', 'media', 'generated');
const GENERATED_DATA_DIR = path.join(process.cwd(), 'data', 'generated');

const SUPPORTED_IMG = ['.jpg', '.jpeg', '.png', '.webp', '.avif'];
const SUPPORTED_VID = ['.mp4', '.webm'];

function getSHA256(filePath: string): string {
  const fileBuffer = fs.readFileSync(filePath);
  const hashSum = crypto.createHash('sha256');
  hashSum.update(fileBuffer);
  return hashSum.digest('hex');
}

function isValidSlug(name: string): boolean {
  return /^[a-z0-9\-]+$/.test(name);
}

function cleanStr(str: string): string {
  return str.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
}

async function generateMediaIndex() {
  console.log("Generating media index...");

  if (!fs.existsSync(MEDIA_ROOT)) {
    console.error("❌ content/media/ directory not found.");
    process.exit(1);
  }

  fs.mkdirSync(GENERATED_PUBLIC_ROOT, { recursive: true });
  fs.mkdirSync(GENERATED_DATA_DIR, { recursive: true });

  const categories = ['yuzme-havuzu', 'selale', 'yapay-kaya', 'dis-cephe', 'kilit-tasi', 'bordur-tasi'];
  
  const filesMap = new Map<string, {
    hash: string;
    ext: string;
    categories: Set<string>;
    sourcePaths: string[];
    type: 'image' | 'video';
  }>();

  let hasError = false;

  for (const cat of categories) {
    const catDir = path.join(MEDIA_ROOT, cat);
    if (!fs.existsSync(catDir)) continue;

    const files = fs.readdirSync(catDir);
    for (const file of files) {
      if (file === 'README.md' || file === '.DS_Store' || file.endsWith('.json')) continue;

      const ext = path.extname(file).toLowerCase();
      const baseName = path.basename(file, ext);
      const isImg = SUPPORTED_IMG.includes(ext);
      const isVid = SUPPORTED_VID.includes(ext);

      if (!isImg && !isVid) {
        console.warn(`⚠️  Unsupported file format skipped: ${path.join(cat, file)}`);
        continue;
      }

      if (!isValidSlug(baseName)) {
        console.error(`❌ Invalid file name: ${file}. Use only lowercase, numbers, and dashes without spaces or Turkish chars.`);
        hasError = true;
        continue;
      }

      const filePath = path.join(catDir, file);
      const hash = getSHA256(filePath);
      // We take first 12 chars of hash for shorter ID
      const shortHash = hash.substring(0, 12);

      if (!filesMap.has(shortHash)) {
        filesMap.set(shortHash, {
          hash: shortHash,
          ext,
          categories: new Set([cat]),
          sourcePaths: [filePath],
          type: isImg ? 'image' : 'video'
        });
      } else {
        filesMap.get(shortHash)!.categories.add(cat);
        filesMap.get(shortHash)!.sourcePaths.push(filePath);
      }
    }
  }

  if (hasError) {
    console.error("❌ Generation failed due to invalid file names.");
    process.exit(1);
  }

  const generatedIndex: Record<string, unknown>[] = [];
  const generatedManifest: Record<string, string> = {};

  const existingProjectSlugs = new Set(projects.map(p => p.slug));

  for (const [hash, data] of filesMap.entries()) {
    let finalMeta: Record<string, unknown> | null = null;

    // Check JSONs
    const jsonPaths = data.sourcePaths.map(p => {
      const dir = path.dirname(p);
      const base = path.basename(p, path.extname(p));
      return path.join(dir, `${base}.json`);
    });

    const existingJsons = jsonPaths.filter(p => fs.existsSync(p));
    
    if (existingJsons.length > 0) {
      const parsedJsons = existingJsons.map(p => {
        try {
          return JSON.parse(fs.readFileSync(p, 'utf8'));
        } catch (_e) {
          console.error(`❌ Invalid JSON in file: ${p}`);
          hasError = true;
          return null;
        }
      });

      if (hasError) break;

      // Check for conflict if there are multiple JSONs (they must be identical)
      const firstJsonStr = JSON.stringify(parsedJsons[0]);
      for (let i = 1; i < parsedJsons.length; i++) {
        if (JSON.stringify(parsedJsons[i]) !== firstJsonStr) {
          console.error(`❌ Conflicting JSON metadata found for identical media (hash: ${hash}). Ensure all copies have the exact same JSON content.`);
          hasError = true;
          break;
        }
      }

      finalMeta = parsedJsons[0];
    }

    if (hasError) break;

    if (finalMeta?.projectSlug && !existingProjectSlugs.has(finalMeta.projectSlug as string)) {
      console.error(`❌ Invalid projectSlug '${finalMeta.projectSlug}' in metadata for media ${hash}. Project does not exist.`);
      hasError = true;
      break;
    }

    const publicFileName = `${hash}${data.ext}`;
    const publicPath = `/media/generated/${publicFileName}`;
    const destPath = path.join(GENERATED_PUBLIC_ROOT, publicFileName);

    // Copy file if not exists
    if (!fs.existsSync(destPath)) {
      fs.copyFileSync(data.sourcePaths[0], destPath);
    }

    generatedManifest[hash] = publicFileName;

    const fallbackTitle = cleanStr(path.basename(data.sourcePaths[0], data.ext));

    const mediaObj: Record<string, unknown> = {
      id: `sha256-${hash}`,
      type: data.type,
      src: publicPath,
      categories: Array.from(data.categories),
      title: finalMeta?.title || fallbackTitle,
    };

    if (finalMeta?.alt) mediaObj.alt = finalMeta.alt;
    if (finalMeta?.description) mediaObj.description = finalMeta.description;
    if (finalMeta?.projectSlug) mediaObj.projectSlug = finalMeta.projectSlug;
    if (typeof finalMeta?.sortOrder === 'number') mediaObj.sortOrder = finalMeta.sortOrder;
    if (typeof finalMeta?.featured === 'boolean') mediaObj.featured = finalMeta.featured;
    if (data.type === 'video' && finalMeta?.poster) mediaObj.poster = finalMeta.poster;

    // Default alt for images if not provided
    if (data.type === 'image' && !mediaObj.alt) {
      mediaObj.alt = mediaObj.title;
    }

    generatedIndex.push(mediaObj);
  }

  if (hasError) {
    process.exit(1);
  }

  // Write TS file
  const tsContent = `export type MediaType = 'image' | 'video';

export interface GeneratedMedia {
  id: string;
  type: MediaType;
  src: string;
  categories: string[];
  title: string;
  alt?: string;
  description?: string;
  projectSlug?: string;
  sortOrder?: number;
  featured?: boolean;
  poster?: string;
}

export const generatedMediaIndex: GeneratedMedia[] = ${JSON.stringify(generatedIndex, null, 2)};
`;

  fs.writeFileSync(path.join(GENERATED_DATA_DIR, 'media-index.ts'), tsContent);
  fs.writeFileSync(path.join(GENERATED_DATA_DIR, 'media-manifest.json'), JSON.stringify(generatedManifest, null, 2));

  // Clean up orphaned files in public/media/generated/
  const existingPublicFiles = fs.readdirSync(GENERATED_PUBLIC_ROOT);
  const validFileNames = new Set(Object.values(generatedManifest));

  for (const file of existingPublicFiles) {
    if (!validFileNames.has(file)) {
      fs.unlinkSync(path.join(GENERATED_PUBLIC_ROOT, file));
      console.log(`🗑️ Removed orphaned generated file: ${file}`);
    }
  }

  console.log(`✅ Media generation complete. Found ${generatedIndex.length} unique media items.`);
}

generateMediaIndex().catch(console.error);
