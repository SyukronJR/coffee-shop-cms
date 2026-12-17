// src/components/public/PublicHeader.tsx
"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/menu", label: "Menu" },
  { href: "/contact", label: "Contact" },
];

export default function PublicHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  function handleSearch(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const q = searchTerm.trim();
    setMobileOpen(false);
    if (q) {
      router.push(`/menu?search=${encodeURIComponent(q)}`);
    } else {
      router.push("/menu");
    }
  }

  return (
    <div className="pointer-events-none fixed inset-x-0 top-4 z-40 px-4 font-sans sm:px-6">
      <header className="pointer-events-auto mx-auto max-w-6xl rounded-2xl border border-black/5 bg-white/95 font-sans shadow-[0_14px_34px_-14px_rgba(20,40,30,0.22)] backdrop-blur-md">
        <div className="flex items-center justify-between gap-4 px-5 py-3">
          {/* Logo */}
          <Link href="/" className="flex shrink-0 items-center gap-2.5">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#1F3B2D] text-xs font-bold text-[#F8F0E1]">
              KL
            </span>
            <span className="text-sm font-bold tracking-[0.12em] text-[#1A2E24] uppercase">
              KOPI LEMBUR
            </span>
          </Link>

          {/* Desktop Links */}
          <nav
            aria-label="Navigasi Utama"
            className="hidden items-center gap-7 md:flex"
          >
            {LINKS.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-sm transition ${
                    active
                      ? "font-bold text-[#1A2E24] underline decoration-[#1F3B2D] decoration-2 underline-offset-[10px]"
                      : "font-medium text-[#3F5248] hover:text-[#1F3B2D]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Search Box + Button */}
          <form
            onSubmit={handleSearch}
            className="hidden items-center gap-2 lg:flex"
          >
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Cari Jenis Kopi..."
              aria-label="Cari Jenis Kopi"
              className="w-44 rounded-lg border border-[#D9DFDC] bg-white px-3.5 py-1.5 text-xs text-[#1A2E24] placeholder-[#8A9991] outline-none transition focus:border-[#1F3B2D]"
            />
            <button
              type="submit"
              className="cursor-pointer rounded-lg bg-[#1F3B2D] px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-[#162C21]"
            >
              Search
            </button>
          </form>

          {/* Mobile Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="cursor-pointer rounded-lg border border-[#D9DFDC] bg-white px-3 py-1.5 text-xs font-semibold text-[#1F3B2D] md:hidden"
          >
            {mobileOpen ? "Tutup" : "Menu"}
          </button>
        </div>

        {/* Mobile Menu Drawer */}
        {mobileOpen && (
          <div className="space-y-3 border-t border-[#ECEAE4] px-5 py-4 md:hidden">
            <nav className="flex flex-col gap-2.5">
              {LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-sm font-semibold text-[#1A2E24] hover:text-[#1F3B2D]"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <form onSubmit={handleSearch} className="flex gap-2 pt-1">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Cari Jenis Kopi..."
                className="flex-1 rounded-lg border border-[#D9DFDC] bg-white px-3 py-1.5 text-xs text-[#1A2E24] outline-none focus:border-[#1F3B2D]"
              />
              <button
                type="submit"
                className="cursor-pointer rounded-lg bg-[#1F3B2D] px-3.5 py-1.5 text-xs font-semibold text-white"
              >
                Search
              </button>
            </form>
          </div>
        )}
      </header>
    </div>
  );
}
