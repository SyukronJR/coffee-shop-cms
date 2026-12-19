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
    <div className="flex h-full flex-col justify-between bg-[#0F2A24] px-5 py-7 text-[#F2EEE3]">
      <div className="space-y-8">
        {/* Brand Header */}
        <div className="border-b border-white/10 pb-5">
          <Link
            href="/admin"
            onClick={() => setMobileOpen(false)}
            className="block"
          >
            <p className="font-sans text-[10px] font-bold uppercase tracking-[0.22em] text-[#E6A23C]">
              Workspace Admin
            </p>
            <p className="mt-1 font-serif text-2xl font-bold tracking-tight text-white">
              Kopi Lembur
            </p>
          </Link>
        </div>

        {/* Navigation Links */}
        <nav aria-label="Navigasi Admin" className="space-y-1.5">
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
                className={`group flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm transition ${
                  isActive
                    ? "bg-[#E6A23C] font-semibold text-[#0F2A24] shadow-sm"
                    : "font-medium text-[#DCE6E0]/80 hover:bg-white/8 hover:text-white"
                }`}
              >
                <span>{item.label}</span>
                <span
                  className={`font-mono text-xs ${
                    isActive
                      ? "text-[#0F2A24]/80"
                      : "text-[#DCE6E0]/45 group-hover:text-[#E6A23C]"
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
      <div className="space-y-3 border-t border-white/10 pt-5">
        <div className="space-y-0.5 px-1">
          <p className="text-xs font-semibold text-white">{adminName}</p>
          <p className="truncate text-[11px] text-[#DCE6E0]/65">{adminEmail}</p>
        </div>

        <div className="flex flex-col gap-2">
          <Link
            href="/"
            target="_blank"
            className="flex items-center justify-between rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-[#F2EEE3] transition hover:border-[#E6A23C]/60 hover:bg-white/10"
          >
            <span>Lihat Halaman Publik</span>
            <span aria-hidden="true">↗</span>
          </Link>

          <button
            type="button"
            onClick={handleLogout}
            disabled={loggingOut}
            className="w-full cursor-pointer rounded-xl border border-[#E57373]/35 bg-[#E57373]/10 px-3.5 py-2 text-left text-xs font-semibold text-[#FFB4B4] transition hover:bg-[#E57373]/20 disabled:opacity-60"
          >
            {loggingOut ? "Mengeluarkan sesi..." : "Keluar"}
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Top Bar */}
      <div className="sticky top-0 z-30 flex items-center justify-between border-b border-white/10 bg-[#0F2A24] px-4 py-3 text-[#F2EEE3] lg:hidden">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#E6A23C]">
            Admin
          </span>
          <p className="font-serif text-base font-bold text-white">
            Kopi Lembur
          </p>
        </div>
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="cursor-pointer rounded-lg border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-[#F2EEE3]"
        >
          {mobileOpen ? "Tutup" : "Menu"}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 flex lg:hidden">
          <aside className="w-72 border-r border-white/10 bg-[#0F2A24] shadow-xl">
            {sidebarContent}
          </aside>
          <button
            type="button"
            aria-label="Tutup menu"
            onClick={() => setMobileOpen(false)}
            className="flex-1 bg-black/40"
          />
        </div>
      )}

      {/* Desktop Fixed Sidebar */}
      <aside className="hidden w-64 shrink-0 bg-[#0F2A24] lg:block">
        <div className="sticky top-0 h-screen">{sidebarContent}</div>
      </aside>
    </>
  );
}