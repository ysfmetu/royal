import { getCurrentUser, isCurrentUserAdmin } from "@/lib/auth/admin";
import { redirect } from "next/navigation";
import LoginForm from "./LoginForm";
import { Metadata } from "next";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Yönetici Girişi | Royal Peyzaj",
  robots: {
    index: false,
    follow: false,
  },
};

/**
 * Admin Login Page.
 * Authenticated admins are redirected immediately to /admin.
 */
export default async function LoginPage() {
  const user = await getCurrentUser();
  if (user) {
    const isAdmin = await isCurrentUserAdmin(user.id);
    if (isAdmin) {
      redirect("/admin");
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-stone-50 px-4 py-12 sm:px-6 lg:px-8">
      <div className="w-full max-w-md space-y-8 bg-white p-8 rounded shadow-md border border-stone-200">
        <div className="text-center">
          <span className="font-serif text-2xl font-bold tracking-wider text-forest uppercase">
            ROYAL PEYZAJ
          </span>
          <h1 className="mt-4 text-xl font-medium text-stone-900">
            Yönetim Paneli Girişi
          </h1>
          <p className="mt-2 text-xs text-stone-500">
            Web sitesi içeriklerini yönetmek için giriş yapın.
          </p>
        </div>
        <LoginForm />
      </div>
    </div>
  );
}
