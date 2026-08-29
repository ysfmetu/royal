/**
 * Verify Supabase foundation files and configuration.
 * This script performs static checks only — no network calls.
 */

import * as fs from "fs";
import * as path from "path";

const ROOT = path.resolve(__dirname, "..");
let hasErrors = false;

function check(label: string, ok: boolean, detail?: string) {
  if (ok) {
    console.log(`  ✅ ${label}`);
  } else {
    console.error(`  ❌ ${label}${detail ? ` — ${detail}` : ""}`);
    hasErrors = true;
  }
}

function fileExists(rel: string): boolean {
  return fs.existsSync(path.join(ROOT, rel));
}

function fileContains(rel: string, text: string): boolean {
  if (!fileExists(rel)) return false;
  const content = fs.readFileSync(path.join(ROOT, rel), "utf-8");
  return content.includes(text);
}

function fileDoesNotContain(rel: string, text: string): boolean {
  if (!fileExists(rel)) return true;
  const content = fs.readFileSync(path.join(ROOT, rel), "utf-8");
  return !content.includes(text);
}

console.log("\n🔍 Verifying Supabase foundation...\n");

// 1. Environment variables in .env.example
console.log("1. Environment variables:");
check(
  "NEXT_PUBLIC_SUPABASE_URL in .env.example",
  fileContains(".env.example", "NEXT_PUBLIC_SUPABASE_URL=")
);
check(
  "NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.example",
  fileContains(".env.example", "NEXT_PUBLIC_SUPABASE_ANON_KEY=")
);
check(
  "SUPABASE_SERVICE_ROLE_KEY in .env.example",
  fileContains(".env.example", "SUPABASE_SERVICE_ROLE_KEY=")
);

// 2. Service role key NOT used in client modules
console.log("\n2. Security checks:");
check(
  "Service role key not in lib/supabase/client.ts",
  fileDoesNotContain("lib/supabase/client.ts", "SUPABASE_SERVICE_ROLE_KEY")
);
check(
  "Service role key not in lib/supabase/server.ts",
  fileDoesNotContain("lib/supabase/server.ts", "SUPABASE_SERVICE_ROLE_KEY")
);
check(
  "Service role key not in lib/supabase/middleware.ts",
  fileDoesNotContain("lib/supabase/middleware.ts", "SUPABASE_SERVICE_ROLE_KEY")
);
check(
  "admin.ts has server-only import",
  fileContains("lib/supabase/admin.ts", 'import "server-only"')
);

// Check no hardcoded secrets in source
const sensitivePatterns = [
  /eyJ[A-Za-z0-9_-]{20,}\.[A-Za-z0-9_-]{20,}/,  // JWT-like tokens
  /sk_[a-zA-Z0-9]{20,}/,                          // Stripe-like keys
  /password\s*[:=]\s*["'][^"']+["']/i,             // Hardcoded passwords
];
const filesToScan = [
  "lib/supabase/client.ts",
  "lib/supabase/server.ts",
  "lib/supabase/admin.ts",
  "lib/supabase/middleware.ts",
  "lib/repositories/categories.ts",
  "lib/repositories/projects.ts",
  "lib/repositories/media.ts",
  "config/media.ts",
  "types/database.ts",
  "types/content.ts",
];
let foundSecret = false;
for (const f of filesToScan) {
  if (!fileExists(f)) continue;
  const content = fs.readFileSync(path.join(ROOT, f), "utf-8");
  for (const pattern of sensitivePatterns) {
    if (pattern.test(content)) {
      foundSecret = true;
      console.error(`  ❌ Potential secret found in ${f}`);
    }
  }
}
if (!foundSecret) {
  check("No hardcoded secrets in source files", true);
}

// 3. Migration file
console.log("\n3. Migration:");
const migrationsDir = path.join(ROOT, "supabase/migrations");
const migrationExists = fs.existsSync(migrationsDir);
check("supabase/migrations/ directory exists", migrationExists);

if (migrationExists) {
  const migrations = fs.readdirSync(migrationsDir).filter((f: string) => f.endsWith(".sql"));
  check("At least one .sql migration file exists", migrations.length > 0);

  if (migrations.length > 0) {
    const migrationPath = path.join(migrationsDir, migrations[0]);
    const sql = fs.readFileSync(migrationPath, "utf-8");

    // Tables
    console.log("\n4. Required tables in migration:");
    const requiredTables = [
      "admin_users",
      "categories",
      "projects",
      "project_categories",
      "media",
      "media_categories",
    ];
    for (const table of requiredTables) {
      check(
        `Table '${table}' defined`,
        sql.includes(`create table public.${table}`)
      );
    }

    // RLS
    console.log("\n5. RLS enabled:");
    for (const table of requiredTables) {
      check(
        `RLS on '${table}'`,
        sql.includes(`alter table public.${table} enable row level security`)
      );
    }

    // is_admin() function
    console.log("\n6. Functions:");
    check(
      "is_admin() function defined",
      sql.includes("function public.is_admin()")
    );
    check(
      "set_updated_at() trigger function defined",
      sql.includes("function public.set_updated_at()")
    );

    // Seed categories
    console.log("\n7. Category seeds:");
    const expectedSlugs = [
      "yuzme-havuzu",
      "selale",
      "yapay-kaya",
      "dis-cephe",
      "kilit-tasi",
      "bordur-tasi",
    ];
    for (const slug of expectedSlugs) {
      check(`Category '${slug}' seeded`, sql.includes(`'${slug}'`));
    }

    // Storage
    console.log("\n8. Storage:");
    check(
      "royal-media bucket defined",
      sql.includes("'royal-media'")
    );
    check(
      "Storage select policy",
      sql.includes("royal_media_select_public")
    );
    check(
      "Storage insert policy",
      sql.includes("royal_media_insert_admin")
    );
  }
}

// 9. Required files
console.log("\n9. Required files:");
const requiredFiles = [
  "lib/supabase/client.ts",
  "lib/supabase/server.ts",
  "lib/supabase/admin.ts",
  "lib/supabase/middleware.ts",
  "config/media.ts",
  "types/database.ts",
  "types/content.ts",
  "lib/repositories/categories.ts",
  "lib/repositories/projects.ts",
  "lib/repositories/media.ts",
  "docs/supabase-setup.md",
];
for (const f of requiredFiles) {
  check(f, fileExists(f));
}

// 10. Repository functions
console.log("\n10. Repository functions:");
check(
  "getPublishedCategories() exists",
  fileContains("lib/repositories/categories.ts", "getPublishedCategories")
);
check(
  "getPublishedProjects() exists",
  fileContains("lib/repositories/projects.ts", "getPublishedProjects")
);
check(
  "getPublishedProjectBySlug() exists",
  fileContains("lib/repositories/projects.ts", "getPublishedProjectBySlug")
);
check(
  "getPublishedGalleryMedia() exists",
  fileContains("lib/repositories/media.ts", "getPublishedGalleryMedia")
);
check(
  "getPublishedMediaByCategory() exists",
  fileContains("lib/repositories/media.ts", "getPublishedMediaByCategory")
);

// 11. Graceful fallback
console.log("\n11. Graceful fallback:");
for (const repoFile of [
  "lib/repositories/categories.ts",
  "lib/repositories/projects.ts",
  "lib/repositories/media.ts",
]) {
  check(
    `${repoFile} checks for missing env`,
    fileContains(repoFile, "NEXT_PUBLIC_SUPABASE_URL") &&
      fileContains(repoFile, "NEXT_PUBLIC_SUPABASE_ANON_KEY")
  );
}

// Summary
console.log("");
if (hasErrors) {
  console.error("❌ Supabase foundation verification FAILED.\n");
  process.exit(1);
} else {
  console.log("✅ Supabase foundation verification PASSED.\n");
  process.exit(0);
}
