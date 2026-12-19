// src/components/public/LineupSection.tsx
"use client";

import { useState } from "react";
import Link from "next/link";
import type { PublicMenuItem } from "@/lib/public-data";

const CARD_THEMES = [
  {
    bg: "bg-[#183629]",
    title: "text-[#F1F0E8]",
    desc: "text-[#DCE3D4]",
    tag: "border-[#DCE3D4]/45 text-[#F1F0E8]",
    btn: "bg-[#F1F0E8] text-[#183629] border-[#0F241B] shadow-[3px_3px_0px_#E6A23C]",
  },
  {
    bg: "bg-[#E6A23C]",
    title: "text-[#183629]",
    desc: "text-[#183629]/85",
    tag: "border-[#183629]/55 text-[#183629]",
    btn: "bg-[#F1F0E8] text-[#183629] border-[#183629] shadow-[3px_3px_0px_#183629]",
  },
  {
    bg: "bg-[#D1D9BE]",
    title: "text-[#183629]",
    desc: "text-[#2D4035]",
    tag: "border-[#183629]/45 text-[#183629]",
    btn: "bg-[#183629] text-[#F1F0E8] border-[#183629] shadow-[3px_3px_0px_#E6A23C]",
  },
] as const;

type FilterCategory = "all" | "kopi_hitam" | "kopi_susu" | "non_kopi";

const FILTER_TABS: readonly { id: FilterCategory; label: string }[] = [
  { id: "all", label: "Semua" },
  { id: "kopi_hitam", label: "Kopi Hitam" },
  { id: "kopi_susu", label: "Kopi Susu" },
  { id: "non_kopi", label: "Non Kopi" },
];

const ALLOWED_CATEGORIES: readonly PublicMenuItem["category"][] = [
  "kopi_hitam",
  "kopi_susu",
  "non_kopi",
];

function getMenuImage(name: string, imageUrl: string) {
  if (imageUrl) return imageUrl;
  const lower = name.toLowerCase();
  if (lower.includes("americano")) return "/img/Americano.png";
  if (lower.includes("gula aren") || lower.includes("kopi susu")) {
    return "/img/Kopi susu gula aren.png";
  }
  if (lower.includes("cappucino") || lower.includes("cappuccino")) {
    return "/img/Cappucino.png";
  }
  if (lower.includes("caramel")) return "/img/Caramel Late.png";
  if (lower.includes("chocolate")) return "/img/Chocolate Hazelnut.png";
  if (lower.includes("hazelnut")) return "/img/Hazelnut Latte.png";
  if (lower.includes("espresso")) return "/img/Espresso.png";
  return "/img/HERO3.png";
}

function getTags(category: PublicMenuItem["category"], price: number) {
  const priceTag = `RP ${price.toLocaleString("id-ID")}`;
  if (category === "kopi_hitam") return ["KOPI HITAM", priceTag];
  if (category === "kopi_susu") return ["KOPI SUSU", priceTag];
  return ["NON KOPI", priceTag];
}

export default function LineupSection({ menus }: { menus: PublicMenuItem[] }) {
  const [filter, setFilter] = useState<FilterCategory>("all");

  // Hanya menu yang ditandai Best Seller & masuk 3 kategori utama
  const bestSellerPool = menus.filter(
    (m) => Boolean(m.isBestSeller) && ALLOWED_CATEGORIES.includes(m.category)
  );

  // Jika tidak ada menu Best Seller sama sekali, sembunyikan section di Home
  if (bestSellerPool.length === 0) return null;

  const displayMenus =
    filter === "all"
      ? bestSellerPool
      : bestSellerPool.filter((m) => m.category === filter);

  return (
    <section className="bg-coffee-pattern-cream py-20 text-[#183629] sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Header Rata Kiri + Pill Filter 3 Kategori */}
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="inline-block border-b-2 border-[#E6A23C] pb-0.5 font-hand text-2xl font-bold text-[#183629]">
              fresh off the bar
            </p>
            <h2 className="mt-1 font-display text-4xl font-black tracking-tight text-[#183629] sm:text-5xl">
              Best Seller
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {FILTER_TABS.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`cursor-pointer rounded-full px-4 py-1.5 font-sans text-xs font-bold transition ${
                    active
                      ? "bg-[#183629] text-[#F1F0E8] shadow-sm"
                      : "border border-[#183629]/20 bg-[#F1F0E8] text-[#183629] hover:border-[#183629]/45 hover:bg-[#183629]/5"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Grid Best Seller */}
        {displayMenus.length === 0 ? (
          <p className="mt-16 rounded-2xl border border-dashed border-[#183629]/25 bg-[#F1F0E8]/70 py-10 text-center font-sans text-sm text-[#4E5E55]">
            Belum ada menu Best Seller untuk kategori ini.
          </p>
        ) : (
          <div className="mt-20 grid grid-cols-1 gap-x-7 gap-y-20 md:grid-cols-3">
            {displayMenus.map((item, idx) => {
              const theme = CARD_THEMES[idx % CARD_THEMES.length];
              const tags = getTags(item.category, item.price);
              return (
                <article
                  key={item.id}
                  className={`group relative flex flex-col justify-between rounded-3xl px-7 pt-24 transition-transform duration-300 hover:-translate-y-1 ${
                    idx === 0 ? "pb-10 sm:pb-7" : "pb-7"
                  } ${theme.bg}`}
                >
                  {/* Foto Menonjol di Atas */}
                  <div className="pointer-events-none absolute -top-16 left-1/2 flex h-40 w-full -translate-x-1/2 items-end justify-center">
                    <img
                      src={getMenuImage(item.name, item.imageUrl)}
                      alt={item.name}
                      className="h-full w-auto object-contain drop-shadow-[0_14px_18px_rgba(0,0,0,0.28)] transition duration-300 group-hover:scale-105"
                    />
                  </div>

                  <div>
                    <h3
                      className={`font-display text-2xl font-extrabold ${theme.title}`}
                    >
                      {item.name}
                    </h3>

                    {item.description && (
                      <p
                        className={`mt-2.5 line-clamp-3 font-sans text-xs leading-relaxed ${theme.desc}`}
                      >
                        {item.description}
                      </p>
                    )}

                    {/* Pill Outline Tags */}
                    <div className="mt-4 flex flex-wrap gap-2">
                      {tags.map((tag) => (
                        <span
                          key={tag}
                          className={`rounded-full border px-2.5 py-0.5 font-sans text-[10px] font-bold uppercase tracking-wider ${theme.tag}`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6">
                    <Link
                      href="/menu"
                      className={`inline-flex items-center gap-1.5 rounded-full border-2 px-5 py-2 font-sans text-xs font-extrabold transition hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none ${theme.btn}`}
                    >
                      <span>+ Order</span>
                    </Link>
                  </div>

                  {/* Stiker Miring "house fave" khusus kartu pertama */}
                  {idx === 0 && (
                    <span className="pointer-events-none absolute -right-2 -bottom-3 -rotate-6 rounded-full bg-[#E6A23C] px-4 py-1.5 font-hand text-base font-bold text-[#183629] shadow-md">
                      house fave
                    </span>
                  )}
                </article>
              );
            })}
          </div>
        )}

        {/* Garis Putus-putus & Catatan Kaki */}
        <div className="mt-14 border-t border-dashed border-[#183629]/30 pt-5">
          <p className="flex items-center gap-2.5 font-sans text-xs font-medium text-[#2D4035]">
            <svg
              className="h-4 w-4 shrink-0 fill-[#183629]"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M12 2C7.58 2 4 6.48 4 12s3.58 10 8 10 8-4.48 8-10S16.42 2 12 2zm-.5 17.9C9.3 17.4 10 14 12 12s2.7-5.4.5-7.9C15.9 4.5 18 7.9 18 12s-2.1 7.5-6.5 7.9z" />
            </svg>
            <span>
              Tersedia pilihan gula aren asli, less sugar, atau extra shot
              espresso sesuai seleramu.
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}