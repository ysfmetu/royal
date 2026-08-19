import fs from 'fs';
import path from 'path';

const MEDIA_ROOT = path.join(process.cwd(), 'content', 'media');
const categories = ['yuzme-havuzu', 'selale', 'yapay-kaya', 'dis-cephe', 'kilit-tasi', 'bordur-tasi'];

const charMap: Record<string, string> = {
  'ç': 'c', 'Ç': 'c',
  'ğ': 'g', 'Ğ': 'g',
  'ı': 'i', 'I': 'i', 'İ': 'i',
  'ö': 'o', 'Ö': 'o',
  'ş': 's', 'Ş': 's',
  'ü': 'u', 'Ü': 'u'
};

function slugify(text: string): string {
  let str = text;
  
  // Replace Turkish characters
  for (const [key, val] of Object.entries(charMap)) {
    str = str.replace(new RegExp(key, 'g'), val);
  }
  
  return str
    .toLowerCase()
    .replace(/[^a-z0-9\-]+/g, '-') // Replace non-alphanumeric chars with dash
    .replace(/\-+/g, '-') // Replace multiple dashes with single dash
    .replace(/^\-|\-$/g, ''); // Trim dashes from start and end
}

function renameInvalidFiles() {
  console.log("Tarama ve yeniden adlandırma başlatılıyor...");
  
  for (const cat of categories) {
    const catDir = path.join(MEDIA_ROOT, cat);
    if (!fs.existsSync(catDir)) continue;

    const files = fs.readdirSync(catDir);
    for (const file of files) {
      if (file === 'README.md' || file === '.DS_Store') continue;

      const ext = path.extname(file);
      const baseName = path.basename(file, ext);
      const isJson = ext.toLowerCase() === '.json';

      // Slugify the basename
      const safeBaseName = slugify(baseName);
      const newFileName = `${safeBaseName}${ext}`;

      if (file !== newFileName) {
        const oldPath = path.join(catDir, file);
        const newPath = path.join(catDir, newFileName);
        
        // Prevent overwriting if a file with the new name already exists
        if (!fs.existsSync(newPath)) {
          fs.renameSync(oldPath, newPath);
          console.log(`✅ Yeniden adlandırıldı: "${file}" -> "${newFileName}"`);
        } else {
          // Add a random suffix to avoid collision
          const uniqueName = `${safeBaseName}-${Math.floor(Math.random() * 1000)}${ext}`;
          fs.renameSync(oldPath, path.join(catDir, uniqueName));
          console.log(`✅ Yeniden adlandırıldı (çakışma önlendi): "${file}" -> "${uniqueName}"`);
        }
      }
    }
  }
  
  console.log("Tüm hatalı dosyalar güvenli formata dönüştürüldü.");
}

renameInvalidFiles();
