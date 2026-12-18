// src/components/public/PublicHeader.tsx
"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/menu", label: "Menu" },
  { href: "/contact", label: "Contact" },
];

export default function PublicHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    setMobileOpen(false);
    if (trimmed) {
      router.push(`/menu?q=${encodeURIComponent(trimmed)}`);
    } else {
      router.push("/menu");
    }
  };

  return (
    <header className="pointer-events-none fixed inset-x-0 top-4 z-50 px-4 sm:px-6">
      <div className="pointer-events-auto mx-auto max-w-6xl rounded-full border border-[#183629]/25 bg-[#E6EAD9]/90 px-4 py-2 text-[#183629] shadow-[0_10px_28px_-12px_rgba(24,54,41,0.28)] backdrop-blur-md sm:px-6">
        <div className="flex items-center justify-between gap-4">
          {/* Logo Gambar + Brand */}
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2.5"
            onClick={() => setMobileOpen(false)}
          >
            <img
              src="/img/logo.jpg"
              alt="Logo Kopi Lembur"
              className="h-9 w-9 rounded-full border border-[#183629]/20 object-cover"
            />
            <span className="font-display text-base font-black tracking-tight text-[#183629] sm:text-lg">
              KOPI LEMBUR
            </span>
          </Link>

          {/* Desktop Nav Links */}
          <nav
            aria-label="Navigasi utama"
            className="hidden items-center gap-6 md:flex"
          >
            {NAV_LINKS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`font-sans text-sm transition ${
                    isActive
                      ? "font-bold text-[#183629] underline decoration-[#E6A23C] decoration-2 underline-offset-8"
                      : "font-medium text-[#183629]/80 hover:text-[#183629]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Search */}
          <form
            onSubmit={handleSearch}
            className="hidden items-center gap-2 lg:flex"
          >
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari Jenis Kopi..."
              className="w-44 rounded-full border border-[#183629]/25 bg-[#F1F0E8] px-3.5 py-1.5 font-sans text-xs text-[#183629] placeholder:text-[#183629]/55 focus:border-[#183629] focus:outline-none"
            />
            <button
              type="submit"
              className="cursor-pointer rounded-full bg-[#183629] px-4 py-1.5 font-sans text-xs font-bold text-[#F1F0E8] transition hover:bg-[#0F241B]"
            >
              Search
            </button>
          </form>

          {/* Mobile Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label="Buka menu navigasi"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#183629]/25 bg-[#F1F0E8] text-[#183629] md:hidden"
          >
            {mobileOpen ? "✕" : "☰"}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="mt-3 space-y-3 border-t border-[#183629]/15 pt-3 pb-1 md:hidden">
            <nav className="flex flex-col gap-2">
              {NAV_LINKS.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`rounded-xl px-3 py-2 font-sans text-sm ${
                      isActive
                        ? "bg-[#183629] font-bold text-[#F1F0E8]"
                        : "font-medium text-[#183629] hover:bg-[#183629]/10"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <form onSubmit={handleSearch} className="flex items-center gap-2">
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari Jenis Kopi..."
                className="flex-1 rounded-full border border-[#183629]/25 bg-[#F1F0E8] px-3.5 py-2 font-sans text-xs text-[#183629] placeholder:text-[#183629]/55 focus:border-[#183629] focus:outline-none"
              />
              <button
                type="submit"
                className="cursor-pointer rounded-full bg-[#183629] px-4 py-2 font-sans text-xs font-bold text-[#F1F0E8]"
              >
                Search
              </button>
            </form>
          </div>
        )}
      </div>
    </header>
  );
}