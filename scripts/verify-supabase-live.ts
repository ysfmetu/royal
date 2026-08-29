/**
 * Live Supabase connection verification.
 * Performs READ-ONLY checks against the real Supabase project.
 * Never logs secrets, emails, UUIDs, or API keys.
 */

import * as fs from "fs";
import * as path from "path";
import { createClient } from "@supabase/supabase-js";

// ---------------------------------------------------------------------------
// Load .env.local manually (no heavy dependency needed)
// ---------------------------------------------------------------------------
function loadEnvFile(filePath: string) {
  if (!fs.existsSync(filePath)) return;
  const content = fs.readFileSync(filePath, "utf-8");
  for (const line of content.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eqIdx = trimmed.indexOf("=");
    if (eqIdx === -1) continue;
    const key = trimmed.slice(0, eqIdx).trim();
    const value = trimmed.slice(eqIdx + 1).trim().replace(/^["']|["']$/g, "");
    if (!process.env[key]) {
      process.env[key] = value;
    }
  }
}

const ROOT = path.resolve(__dirname, "..");
loadEnvFile(path.join(ROOT, ".env.local"));

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------
let hasErrors = false;

function pass(label: string) {
  console.log(`  ✅ ${label}`);
}

function fail(label: string, detail?: string) {
  console.error(`  ❌ ${label}${detail ? ` — ${detail}` : ""}`);
  hasErrors = true;
}

function check(label: string, ok: boolean, detail?: string) {
  if (ok) pass(label);
  else fail(label, detail);
}

const EXPECTED_SLUGS = [
  "yuzme-havuzu",
  "selale",
  "yapay-kaya",
  "dis-cephe",
  "kilit-tasi",
  "bordur-tasi",
];

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------
async function main() {
  console.log("\n🔍 Live Supabase verification\n");

  // 1. Environment validation
  console.log("1. Environment variables:");

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY ?? "";

  check("NEXT_PUBLIC_SUPABASE_URL is set", supabaseUrl.length > 0);
  check("NEXT_PUBLIC_SUPABASE_ANON_KEY is set", anonKey.length > 0);
  check("SUPABASE_SERVICE_ROLE_KEY is set", serviceRoleKey.length > 0);
  check("URL uses https://", supabaseUrl.startsWith("https://"));
  check("URL does not end with /rest/v1", !supabaseUrl.endsWith("/rest/v1"));

  if (!supabaseUrl || !anonKey || !serviceRoleKey) {
    console.error("\n❌ Missing required environment variables. Cannot proceed.\n");
    process.exit(1);
  }

  // 2. .env.local Git safety
  console.log("\n2. .env.local Git safety:");

  const envLocalPath = path.join(ROOT, ".env.local");
  check(".env.local exists locally", fs.existsSync(envLocalPath));

  const gitignoreContent = fs.readFileSync(path.join(ROOT, ".gitignore"), "utf-8");
  const hasEnvIgnore =
    gitignoreContent.includes(".env*") ||
    gitignoreContent.includes(".env.local");
  check(".gitignore covers .env.local", hasEnvIgnore);

  const hasExampleException = gitignoreContent.includes("!.env.example");
  check(".env.example is NOT ignored (exception in .gitignore)", hasExampleException);

  const envExample = fs.readFileSync(path.join(ROOT, ".env.example"), "utf-8");
  const jwtPattern = /eyJ[A-Za-z0-9_-]{20,}\.[A-Za-z0-9_-]{20,}/;
  check(".env.example contains no real keys", !jwtPattern.test(envExample));

  // 3. Public client tests (anon key)
  console.log("\n3. Public client tests (anon key):");

  const publicClient = createClient(supabaseUrl, anonKey);

  // Categories
  const { data: categories, error: catError } = await publicClient
    .from("categories")
    .select("slug, name")
    .order("sort_order", { ascending: true });

  if (catError) {
    fail("Read categories", `Connection error: ${catError.message}`);
  } else {
    pass("categories table is readable");
    check("Exactly 6 categories", categories?.length === 6, `found ${categories?.length ?? 0}`);

    if (categories) {
      const slugs = categories.map((c: { slug: string }) => c.slug);
      for (const expected of EXPECTED_SLUGS) {
        check(`Category '${expected}' exists`, slugs.includes(expected));
      }
    }
  }

  // Projects (public query should return only published)
  const { data: pubProjects, error: projError } = await publicClient
    .from("projects")
    .select("status")
    .limit(100);

  if (projError) {
    fail("Read projects (public)", `Connection error: ${projError.message}`);
  } else {
    pass("projects table is readable (public)");
    const nonPublished = (pubProjects ?? []).filter(
      (p: { status: string }) => p.status !== "published"
    );
    check(
      "Public query returns only published projects",
      nonPublished.length === 0,
      `found ${nonPublished.length} non-published rows`
    );
  }

  // Media (public query should return only published)
  const { data: pubMedia, error: mediaError } = await publicClient
    .from("media")
    .select("status")
    .limit(100);

  if (mediaError) {
    fail("Read media (public)", `Connection error: ${mediaError.message}`);
  } else {
    pass("media table is readable (public)");
    const nonPublishedMedia = (pubMedia ?? []).filter(
      (m: { status: string }) => m.status !== "published"
    );
    check(
      "Public query returns only published media",
      nonPublishedMedia.length === 0,
      `found ${nonPublishedMedia.length} non-published rows`
    );
  }

  // admin_users should NOT be readable by anon
  const { data: anonAdminData, error: adminAnonError } = await publicClient
    .from("admin_users")
    .select("user_id")
    .limit(1);

  if (adminAnonError) {
    pass("admin_users blocked for anon (error returned)");
  } else {
    check(
      "admin_users returns empty for anon (RLS)",
      !anonAdminData || anonAdminData.length === 0,
      `returned ${anonAdminData?.length ?? 0} rows`
    );
  }

  // 4. Server/admin client tests (service role key)
  console.log("\n4. Server/admin client tests (service role key):");

  const adminClient = createClient(supabaseUrl, serviceRoleKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });

  // admin_users
  const { data: admins, error: adminsError } = await adminClient
    .from("admin_users")
    .select("user_id");

  if (adminsError) {
    fail("Read admin_users", `Error: ${adminsError.message}`);
  } else {
    pass("admin_users table is accessible");
    check("At least 1 admin user exists", (admins?.length ?? 0) >= 1, `found ${admins?.length ?? 0}`);
    console.log(`     ℹ️  Admin user count: ${admins?.length ?? 0}`);
  }

  // categories (admin)
  const { data: adminCats, error: adminCatError } = await adminClient
    .from("categories")
    .select("id");

  if (adminCatError) {
    fail("Read categories (admin)", adminCatError.message);
  } else {
    pass("categories table accessible (admin)");
    check("6 categories exist", adminCats?.length === 6, `found ${adminCats?.length ?? 0}`);
  }

  // Tables accessibility
  const tablesToCheck = [
    "projects",
    "media",
    "project_categories",
    "media_categories",
  ];

  for (const table of tablesToCheck) {
    const { error: tblError } = await adminClient.from(table).select("*").limit(1);
    if (tblError) {
      fail(`${table} accessible (admin)`, tblError.message);
    } else {
      pass(`${table} accessible (admin)`);
    }
  }

  // 5. Storage verification
  console.log("\n5. Storage verification:");

  const { data: buckets, error: bucketsError } = await adminClient.storage.listBuckets();

  if (bucketsError) {
    fail("List storage buckets", bucketsError.message);
  } else {
    const royalBucket = buckets?.find((b: { id: string }) => b.id === "royal-media");
    check("royal-media bucket exists", !!royalBucket);
    if (royalBucket) {
      check("Bucket name is 'royal-media'", royalBucket.name === "royal-media");
      check("Bucket is public", (royalBucket as { public?: boolean }).public === true);
    }
  }

  // Summary
  console.log("");
  if (hasErrors) {
    console.error("❌ Live Supabase verification FAILED.\n");
    process.exit(1);
  } else {
    console.log("✅ Live Supabase verification PASSED.\n");
    process.exit(0);
  }
}

main().catch((err) => {
  console.error("❌ Unexpected error:", err instanceof Error ? err.message : "Unknown error");
  process.exit(1);
});
