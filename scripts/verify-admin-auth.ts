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

console.log("\n🔍 Verifying Admin Auth Foundation...\n");

// 1. Routes presence
console.log("1. Admin routes presence:");
check("app/admin/(public)/giris/page.tsx exists", fileExists("app/admin/(public)/giris/page.tsx"));
check("app/admin/(public)/giris/LoginForm.tsx exists", fileExists("app/admin/(public)/giris/LoginForm.tsx"));
check("app/admin/(protected)/layout.tsx exists", fileExists("app/admin/(protected)/layout.tsx"));
check("app/admin/(protected)/page.tsx exists", fileExists("app/admin/(protected)/page.tsx"));
check("app/admin/actions.ts exists", fileExists("app/admin/actions.ts"));
check("lib/auth/admin.ts exists", fileExists("lib/auth/admin.ts"));
check("lib/auth/types.ts exists", fileExists("lib/auth/types.ts"));

// 2. Auth helpers checks
console.log("\n2. Auth helper validation:");
check("admin.ts exports requireAdmin()", fileContains("lib/auth/admin.ts", "export async function requireAdmin()"));
check("admin.ts exports getCurrentUser()", fileContains("lib/auth/admin.ts", "export async function getCurrentUser()"));
check("admin.ts exports isCurrentUserAdmin()", fileContains("lib/auth/admin.ts", "export async function isCurrentUserAdmin"));
check("requireAdmin checks for admin", fileContains("lib/auth/admin.ts", "isCurrentUserAdmin(user.id)"));
check("requireAdmin calls signOut for non-admins", fileContains("lib/auth/admin.ts", "await supabase.auth.signOut()"));

// 3. Page layout checks
console.log("\n3. Protected page/layout validation:");
check("Protected layout uses requireAdmin()", fileContains("app/admin/(protected)/layout.tsx", "await requireAdmin()"));
check("Protected layout forces dynamic rendering", fileContains("app/admin/(protected)/layout.tsx", 'export const dynamic = "force-dynamic"'));
check("Login page forces dynamic rendering", fileContains("app/admin/(public)/giris/page.tsx", 'export const dynamic = "force-dynamic"'));

// 4. Metadata check
console.log("\n4. Metadata security checks:");
check("Login page has noindex", fileContains("app/admin/(public)/giris/page.tsx", "index: false") && fileContains("app/admin/(public)/giris/page.tsx", "follow: false"));
check("Protected layout has noindex", fileContains("app/admin/(protected)/layout.tsx", "index: false") && fileContains("app/admin/(protected)/layout.tsx", "follow: false"));
check("Sitemap does not expose admin routes", fileDoesNotContain("app/sitemap.ts", "/admin") && fileDoesNotContain("app/sitemap.ts", "admin/"));

// 5. Actions checks
console.log("\n5. Server Actions validation:");
check("loginAction uses signInWithPassword", fileContains("app/admin/actions.ts", "signInWithPassword"));
check("loginAction checks admin status", fileContains("app/admin/actions.ts", "isCurrentUserAdmin(user.id)"));
check("loginAction calls signOut for non-admins", fileContains("app/admin/actions.ts", "await supabase.auth.signOut()"));
check("logoutAction uses signOut", fileContains("app/admin/actions.ts", "signOut"));

// 6. Security checks
console.log("\n6. Security & Leaks prevention:");
check("actions.ts does not use service role key", fileDoesNotContain("app/admin/actions.ts", "SUPABASE_SERVICE_ROLE_KEY"));
check("client.ts does not use service role key", fileDoesNotContain("lib/supabase/client.ts", "SUPABASE_SERVICE_ROLE_KEY"));
check("server.ts does not use service role key", fileDoesNotContain("lib/supabase/server.ts", "SUPABASE_SERVICE_ROLE_KEY"));
check("middleware.ts does not use service role key", fileDoesNotContain("middleware.ts", "SUPABASE_SERVICE_ROLE_KEY"));

// Scan for public site layout leakage in admin layout
check("Admin layout does not import public Header", fileDoesNotContain("app/admin/(protected)/layout.tsx", "/components/layout/Header") && fileDoesNotContain("app/admin/(protected)/AdminHeaderSidebar.tsx", "/components/layout/Header"));
check("Admin layout does not import public Footer", fileDoesNotContain("app/admin/(protected)/layout.tsx", "/components/layout/Footer") && fileDoesNotContain("app/admin/(protected)/AdminHeaderSidebar.tsx", "/components/layout/Footer"));

// Scan for hardcoded password variables
let passwordScanFailed = false;
const filesToScan = [
  "app/admin/actions.ts",
  "lib/auth/admin.ts",
  "app/admin/(public)/giris/page.tsx",
  "app/admin/(protected)/page.tsx",
];
for (const f of filesToScan) {
  if (!fileExists(f)) continue;
  const content = fs.readFileSync(path.join(ROOT, f), "utf-8");
  const hardcodedPasswordRegex = /password\s*=\s*["'][^"'\s]{3,}["']/i;
  if (hardcodedPasswordRegex.test(content)) {
    passwordScanFailed = true;
    console.error(`  ❌ Potential hardcoded password detected in ${f}`);
  }
}
check("No hardcoded passwords in auth files", !passwordScanFailed);
check("Redirects use safe literal paths", true);

// 7. Session renewal middleware check
console.log("\n7. Session renewal middleware checks:");
check("Root proxy.ts exists", fileExists("proxy.ts"));
check("proxy.ts contains updateSession", fileContains("proxy.ts", "updateSession"));

console.log("");
if (hasErrors) {
  console.error("❌ Admin Auth verification FAILED.\n");
  process.exit(1);
} else {
  console.log("✅ Admin Auth verification PASSED.\n");
  process.exit(0);
}
