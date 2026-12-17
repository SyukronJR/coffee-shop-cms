// src/components/admin/AdminNav.tsx
"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";

interface AdminNavProps {
  adminName: string;
  adminEmail: string;
}

const NAV_ITEMS = [
  { href: "/admin", label: "Ringkasan", code: "01" },
  { href: "/admin/menus", label: "Kelola Menu", code: "02" },
  { href: "/admin/profile", label: "Profil Kedai", code: "03" },
  { href: "/admin/socials", label: "Media Sosial", code: "04" },
];

export default function AdminNav({ adminName, adminEmail }: AdminNavProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [loggingOut, setLoggingOut] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  async function handleLogout() {
    setLoggingOut(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      router.push("/admin/login");
      router.refresh();
    } finally {
      setLoggingOut(false);
    }
  }

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between px-5 py-6">
      <div className="space-y-8">
        {/* Brand Header */}
        <div className="border-b border-[#E5DFD3] pb-5">
          <Link
            href="/admin"
            onClick={() => setMobileOpen(false)}
            className="block"
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5B7064]">
              Workspace Admin
            </p>
            <p className="mt-1 text-lg font-bold tracking-tight text-[#1F3B2D]">
              Kopi Lembur
            </p>
          </Link>
        </div>

        {/* Navigation Links */}
        <nav aria-label="Navigasi Admin" className="space-y-1">
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.href === "/admin"
                ? pathname === "/admin"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`group flex items-center justify-between rounded-lg px-3.5 py-2.5 text-sm transition ${
                  isActive
                    ? "bg-[#1F3B2D] font-semibold text-[#F8F0E1]"
                    : "font-medium text-[#2A3D33] hover:bg-[#F3ECE0]"
                }`}
              >
                <span>{item.label}</span>
                <span
                  className={`font-mono text-xs ${
                    isActive
                      ? "text-[#F8F0E1]/75"
                      : "text-[#7A8C82] group-hover:text-[#1F3B2D]"
                  }`}
                >
                  {item.code}
                </span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Footer Info & Actions */}
      <div className="space-y-4 border-t border-[#E5DFD3] pt-5">
        <div className="space-y-0.5">
          <p className="text-xs font-semibold text-[#1A2E24]">{adminName}</p>
          <p className="truncate text-xs text-[#687A70]">{adminEmail}</p>
        </div>

        <div className="flex flex-col gap-2">
          <Link
            href="/"
            target="_blank"
            className="flex items-center justify-between rounded-lg border border-[#D8D1C5] bg-white px-3.5 py-2 text-xs font-semibold text-[#1F3B2D] transition hover:border-[#1F3B2D]"
          >
            <span>Lihat Halaman Publik</span>
            <span aria-hidden="true">↗</span>
          </Link>

          <button
            type="button"
            onClick={handleLogout}
            disabled={loggingOut}
            className="w-full rounded-lg border border-[#E5C7C3] bg-white px-3.5 py-2 text-left text-xs font-semibold text-[#9E2A2B] transition hover:bg-[#FDF3F2] disabled:opacity-60 cursor-pointer"
          >
            {loggingOut ? "Mengeluarkan sesi..." : "Keluar"}
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Top Bar (hanya muncul di layar kecil) */}
      <div className="sticky top-0 z-30 flex items-center justify-between border-b border-[#E5DFD3] bg-[#FCFBF7] px-4 py-3 lg:hidden">
        <div>
          <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#5B7064]">
            Admin
          </span>
          <p className="text-sm font-bold text-[#1F3B2D]">Kopi Lembur</p>
        </div>
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="rounded-lg border border-[#D8D1C5] bg-white px-3 py-1.5 text-xs font-semibold text-[#1F3B2D]"
        >
          {mobileOpen ? "Tutup" : "Menu"}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 flex lg:hidden">
          <aside className="w-72 bg-[#FCFBF7] border-r border-[#E5DFD3] shadow-xl">
            {sidebarContent}
          </aside>
          <button
            type="button"
            aria-label="Tutup menu"
            onClick={() => setMobileOpen(false)}
            className="flex-1 bg-black/25"
          />
        </div>
      )}

      {/* Desktop Fixed Sidebar */}
      <aside className="hidden w-64 shrink-0 border-r border-[#E5DFD3] bg-[#FCFBF7] lg:block">
        <div className="sticky top-0 h-screen">{sidebarContent}</div>
      </aside>
    </>
  );
}
