import { requireAdmin } from "@/lib/auth/admin";
import { Metadata } from "next";
import AdminHeaderSidebar from "./AdminHeaderSidebar";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Yönetim Paneli | Royal Peyzaj",
  robots: {
    index: false,
    follow: false,
  },
};

/**
 * Protected Admin Layout.
 * Checks authentication status and authorization (admin role in admin_users table)
 * on every render using requireAdmin().
 */
export default async function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await requireAdmin();

  return (
    <div className="flex h-screen w-screen bg-stone-100 overflow-hidden">
      <AdminHeaderSidebar userEmail={user.email}>
        {children}
      </AdminHeaderSidebar>
    </div>
  );
}
