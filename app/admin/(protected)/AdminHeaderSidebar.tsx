"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, LayoutDashboard, FolderKanban, Images, Globe, LogOut } from "lucide-react";
import { logoutAction } from "../actions";

interface AdminHeaderSidebarProps {
  userEmail?: string;
  children: React.ReactNode;
}

/**
 * Client-side container providing responsiveness (hamburger toggles),
 * profile information displaying, navigation links, and logout form action triggering.
 */
export default function AdminHeaderSidebar({ userEmail, children }: AdminHeaderSidebarProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const pathname = usePathname();

  const menuItems = [
    {
      label: "Panel",
      href: "/admin",
      icon: LayoutDashboard,
      active: pathname === "/admin",
    },
    {
      label: "Projeler",
      href: "#",
      icon: FolderKanban,
      badge: "Yakında",
    },
    {
      label: "Galeri",
      href: "/admin/galeri",
      icon: Images,
      active: pathname.startsWith("/admin/galeri"),
    },
  ];

  return (
    <>
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-stone-900/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col bg-stone-900 text-stone-100 transition-transform duration-300 lg:static lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Logo Section */}
        <div className="flex h-16 items-center justify-between px-6 border-b border-stone-800">
          <Link href="/admin" className="flex flex-col">
            <span className="font-serif text-lg font-bold tracking-wider text-sage">
              ROYAL PEYZAJ
            </span>
            <span className="text-[10px] text-stone-400 uppercase tracking-widest">
              Yönetim Paneli
            </span>
          </Link>
          <button
            type="button"
            className="lg:hidden text-stone-400 hover:text-white"
            onClick={() => setSidebarOpen(false)}
            aria-label="Menüyü kapat"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Navigation Section */}
        <nav className="flex-1 space-y-1 px-4 py-6 overflow-y-auto">
          {menuItems.map((item, idx) => (
            <div key={idx}>
              {item.badge ? (
                <div className="flex items-center justify-between rounded-md px-3 py-2 text-sm font-medium text-stone-500 cursor-not-allowed">
                  <div className="flex items-center gap-3">
                    <item.icon className="h-5 w-5" />
                    <span>{item.label}</span>
                  </div>
                  <span className="rounded bg-stone-800 px-1.5 py-0.5 text-[9px] font-semibold text-stone-400 uppercase">
                    {item.badge}
                  </span>
                </div>
              ) : (
                <Link
                  href={item.href}
                  className={`flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                    item.active
                      ? "bg-forest text-white"
                      : "text-stone-300 hover:bg-stone-800 hover:text-white"
                  }`}
                >
                  <item.icon className="h-5 w-5" />
                  <span>{item.label}</span>
                </Link>
              )}
            </div>
          ))}
        </nav>

        {/* Footer Profile & Logout */}
        <div className="border-t border-stone-800 p-4 space-y-3">
          {userEmail && (
            <div className="px-2 text-xs text-stone-400 truncate" title={userEmail}>
              {userEmail}
            </div>
          )}
          <div className="flex flex-col gap-2">
            <Link
              href="/"
              className="flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-stone-300 hover:bg-stone-800 hover:text-white transition-colors"
            >
              <Globe className="h-5 w-5" />
              <span>Siteye Git</span>
            </Link>
            <form action={logoutAction} className="w-full">
              <button
                type="submit"
                className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-red-400 hover:bg-red-950/30 hover:text-red-300 transition-colors"
              >
                <LogOut className="h-5 w-5" />
                <span>Çıkış Yap</span>
              </button>
            </form>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Mobile Header Bar */}
        <header className="flex h-16 items-center justify-between border-b border-stone-200 bg-white px-6 lg:hidden">
          <Link href="/admin" className="font-serif text-lg font-bold text-forest">
            ROYAL PEYZAJ
          </Link>
          <button
            type="button"
            className="text-stone-600 hover:text-stone-900 focus:outline-none"
            onClick={() => setSidebarOpen(true)}
            aria-label="Menüyü aç"
          >
            <Menu className="h-6 w-6" />
          </button>
        </header>

        {/* Main Content Viewport */}
        <main className="flex-1 overflow-y-auto bg-stone-50 p-6 lg:p-8">
          {children}
        </main>
      </div>
    </>
  );
}
