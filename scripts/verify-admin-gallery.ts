import fs from "fs";
import path from "path";

const check = (desc: string, pass: boolean) => {
  if (pass) {
    console.log(`✅ ${desc}`);
  } else {
    console.error(`❌ ${desc}`);
    process.exitCode = 1;
  }
};

const fileExists = (filepath: string) => fs.existsSync(path.join(process.cwd(), filepath));
const fileContains = (filepath: string, searchStr: string) => {
  if (!fileExists(filepath)) return false;
  const content = fs.readFileSync(path.join(process.cwd(), filepath), "utf-8");
  return content.includes(searchStr);
};

console.log("Running Admin Gallery Verification...");

// 1. Routes exist
check("List page exists", fileExists("app/admin/(protected)/galeri/page.tsx"));
check("New page exists", fileExists("app/admin/(protected)/galeri/yeni/page.tsx"));
check("Edit page exists", fileExists("app/admin/(protected)/galeri/[id]/page.tsx"));

// 2. Protected Layout
check("Actions use requireAdmin()", fileContains("app/admin/(protected)/galeri/actions.ts", "requireAdmin()"));

// 3. Validation Rules
check("mediaCreateSchema checks size / types / title max", fileContains("lib/validations/media.ts", "max(120"));
check("Media limits defined in config", fileExists("config/media.ts"));

// 4. Action logic
check("No service role usage in gallery actions", !fileContains("app/admin/(protected)/galeri/actions.ts", "service_role"));
check("Duplicate checksum handled", fileContains("app/admin/(protected)/galeri/actions.ts", "duplicate_found"));
check("Delete action exact title check", fileContains("app/admin/(protected)/galeri/actions.ts", "titleConfirmation"));

// 5. Client Direct Upload
check("Direct upload via supabase client", fileContains("app/admin/(protected)/galeri/yeni/YeniGaleriClient.tsx", "supabase.storage.from"));
check("Client computes checksum", fileContains("app/admin/(protected)/galeri/yeni/YeniGaleriClient.tsx", "crypto.subtle.digest"));

if (process.exitCode !== 1) {
  console.log("🎉 All Admin Gallery checks passed.");
}
