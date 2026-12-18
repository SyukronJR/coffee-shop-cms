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

const BOTTOM_TABS = [
  {
    href: "/",
    label: "Home",
    icon: (active: boolean) => (
      <svg
        viewBox="0 0 24 24"
        className="h-7 w-7"
        fill={active ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth={2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3 10.5L12 3l9 7.5V20a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1v-9.5z"
        />
      </svg>
    ),
  },
  {
    href: "/menu",
    label: "Menu",
    icon: (active: boolean) => (
      <svg
        viewBox="0 0 24 24"
        className="h-7 w-7"
        fill={active ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth={2}
      >
        {/* Gelas kopi */}
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M6 8h11v6a4 4 0 01-4 4h-3a4 4 0 01-4-4V8z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M17 9.5h1.5a2.5 2.5 0 010 5H17"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M5 20h13"
        />
      </svg>
    ),
  },
  {
    href: "/about",
    label: "About",
    icon: (active: boolean) => (
      <svg
        viewBox="0 0 24 24"
        className="h-7 w-7"
        fill={active ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth={2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 3a9 9 0 100 18 9 9 0 000-18zm0 6.5h.01M11 12h2v5h-2z"
        />
      </svg>
    ),
  },
  {
    href: "/contact",
    label: "Contact",
    icon: (active: boolean) => (
      <svg
        viewBox="0 0 24 24"
        className="h-7 w-7"
        fill={active ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth={2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
        />
      </svg>
    ),
  },
] as const;

export default function PublicHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    setMobileSearchOpen(false);
    if (trimmed) {
      router.push(`/menu?q=${encodeURIComponent(trimmed)}`);
    } else {
      router.push("/menu");
    }
  };

  return (
    <>
      {/* Top Floating Header */}
      <header className="pointer-events-none fixed inset-x-0 top-4 z-50 px-4 sm:px-6">
        <div className="pointer-events-auto mx-auto max-w-6xl rounded-2xl border border-[#183629]/25 bg-[#E6EAD9]/95 px-4 py-2.5 text-[#183629] shadow-[0_10px_28px_-12px_rgba(24,54,41,0.28)] backdrop-blur-md sm:px-6">
          <div className="flex items-center justify-between gap-4">
            {/* Logo Gambar + Brand */}
            <Link
              href="/"
              className="flex shrink-0 items-center gap-2.5"
              onClick={() => setMobileSearchOpen(false)}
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
              className="hidden items-center gap-9 md:flex"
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
                className="h-10 w-48 rounded-xl border border-[#183629]/25 bg-[#F1F0E8] px-3.5 font-sans text-xs text-[#183629] placeholder:text-[#183629]/55 focus:border-[#183629] focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex h-10 cursor-pointer items-center justify-center rounded-xl bg-[#183629] px-5 font-sans text-xs font-bold text-[#F1F0E8] transition hover:bg-[#0F241B]"
              >
                Search
              </button>
            </form>

            {/* Mobile Quick Search Toggle */}
            <button
              type="button"
              onClick={() => setMobileSearchOpen((prev) => !prev)}
              aria-expanded={mobileSearchOpen}
              aria-label="Cari menu kopi"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-[#183629]/25 bg-[#F1F0E8] text-[#183629] md:hidden"
            >
              {mobileSearchOpen ? (
                "✕"
              ) : (
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2.2}
                >
                  <circle cx="11" cy="11" r="7" />
                  <path strokeLinecap="round" d="M20 20l-3.5-3.5" />
                </svg>
              )}
            </button>
          </div>

          {/* Mobile Search Bar Dropdown */}
          {mobileSearchOpen && (
            <form
              onSubmit={handleSearch}
              className="mt-3 flex items-center gap-2 border-t border-[#183629]/15 pt-3 md:hidden"
            >
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari Jenis Kopi..."
                autoFocus
                className="h-10 flex-1 rounded-xl border border-[#183629]/25 bg-[#F1F0E8] px-3.5 font-sans text-xs text-[#183629] placeholder:text-[#183629]/55 focus:border-[#183629] focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex h-10 cursor-pointer items-center justify-center rounded-xl bg-[#183629] px-4 font-sans text-xs font-bold text-[#F1F0E8]"
              >
                Search
              </button>
            </form>
          )}
        </div>
      </header>

      {/* Native-like Bottom Tab Bar (Mobile Only, 4 items) */}
      <nav
        aria-label="Navigasi bawah"
        className="fixed inset-x-0 bottom-0 z-50 border-t border-[#183629]/15 bg-[#F6F1E7]/95 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-1.5 shadow-[0_-8px_24px_-12px_rgba(15,42,36,0.22)] backdrop-blur-md md:hidden"
      >
        <div className="mx-auto grid max-w-md grid-cols-4 items-center px-2">
          {BOTTOM_TABS.map((tab) => {
            const isActive =
              tab.href === "/"
                ? pathname === "/"
                : pathname.startsWith(tab.href);

            return (
              <Link
                key={tab.href}
                href={tab.href}
                aria-current={isActive ? "page" : undefined}
                className={`flex flex-col items-center justify-center gap-0.5 rounded-xl py-1 font-sans text-[13px] transition ${
                  isActive
                    ? "font-bold text-[#0F2A24]"
                    : "font-medium text-[#4E5E55] hover:text-[#0F2A24]"
                }`}
              >
                <span
                  className={`flex h-7 w-12 items-center justify-center rounded-full transition ${
                    isActive ? "bg-[#E6A23C]/30 text-[#0F2A24]" : ""
                  }`}
                >
                  {tab.icon(isActive)}
                </span>
                <span>{tab.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}