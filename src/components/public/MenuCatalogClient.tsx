// src/components/public/MenuCatalogClient.tsx
"use client";

import { useMemo, useState } from "react";
import type { MenuCategory, PublicMenuItem } from "@/lib/public-data";

const CATEGORIES: Array<{ key: "all" | MenuCategory; label: string }> = [
  { key: "all", label: "Semua" },
  { key: "kopi_susu", label: "Kopi Susu" },
  { key: "kopi_hitam", label: "Kopi Hitam" },
  { key: "non_kopi", label: "Non Kopi" },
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

export default function MenuCatalogClient({
  initialMenus,
  initialSearch = "",
}: {
  initialMenus: PublicMenuItem[];
  initialSearch?: string;
}) {
  const [selectedCategory, setSelectedCategory] = useState<
    "all" | MenuCategory
  >("all");
  const [query, setQuery] = useState(initialSearch);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return initialMenus.filter((item) => {
      const matchCat =
        selectedCategory === "all" || item.category === selectedCategory;
      const matchQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [initialMenus, selectedCategory, query]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 border-b border-[#E5DFD3] pb-5 sm:flex-row sm:items-center">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.key;
            return (
              <button
                key={cat.key}
                type="button"
                onClick={() => setSelectedCategory(cat.key)}
                className={`cursor-pointer rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
                  active
                    ? "bg-[#1F3B2D] text-[#F8F0E1]"
                    : "border border-[#D8D1C5] bg-white text-[#2A3D33] hover:border-[#1F3B2D]"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Cari menu..."
          className="w-full rounded-lg border border-[#D8D1C5] bg-white px-3.5 py-2 text-sm text-[#1A2E24] outline-none focus:border-[#1F3B2D] sm:w-60"
        />
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-[#E5DFD3] bg-white p-8 text-center text-sm text-[#5E7066]">
          Tidak ada menu yang sesuai dengan filter.
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E5DFD3] bg-white shadow-[0_10px_28px_-16px_rgba(24,46,34,0.12)] transition hover:-translate-y-0.5 hover:border-[#1F3B2D]/25"
            >
              <div>
                <div className="relative h-52 w-full overflow-hidden bg-[#F7F5F0]">
                  <img
                    src={getMenuImage(item.name, item.imageUrl)}
                    alt={item.name}
                    className="h-full w-full object-contain p-4 transition duration-300 group-hover:scale-105"
                  />
                  {item.isBestSeller && (
                    <span className="absolute top-3 right-3 rounded-md bg-[#E6A23C] px-2.5 py-1 text-[11px] font-semibold text-[#1F3B2D]">
                      Best Seller
                    </span>
                  )}
                </div>

                <div className="space-y-2 p-5 pb-2">
                  <span className="text-xs font-semibold text-[#5B7064]">
                    {CATEGORIES.find((c) => c.key === item.category)?.label}
                  </span>
                  <h2 className="text-base font-bold text-[#1A2E24]">
                    {item.name}
                  </h2>
                  {item.description && (
                    <p className="text-xs leading-relaxed text-[#5E7066]">
                      {item.description}
                    </p>
                  )}
                </div>
              </div>

              <div className="px-5 pt-3 pb-5">
                <p className="border-t border-[#EFEAE0] pt-3 text-sm font-bold tabular-nums text-[#1F3B2D]">
                  Rp {item.price.toLocaleString("id-ID")}
                </p>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
