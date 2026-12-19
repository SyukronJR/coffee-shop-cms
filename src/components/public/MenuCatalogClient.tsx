// src/components/public/MenuCatalogClient.tsx
"use client";

import { useMemo, useState } from "react";
import ScrollReveal from "@/components/public/ScrollReveal";
import type { PublicMenuItem } from "@/lib/public-data";

const CATEGORIES = [
  { key: "all", label: "Semua" },
  { key: "kopi_susu", label: "Kopi Susu" },
  { key: "kopi_hitam", label: "Kopi Hitam" },
  { key: "non_kopi", label: "Non Kopi" },
] as const;

const CATEGORY_LABEL: Record<string, string> = {
  kopi_susu: "KOPI SUSU",
  kopi_hitam: "KOPI HITAM",
  non_kopi: "NON KOPI",
};

const CARD_THEMES = [
  {
    surface: "bg-[#0F2A24] text-[#F6F1E7] border-[#0F2A24]",
    desc: "text-[#DCE6E0]/90",
    pill: "bg-[#173B32] text-[#F6F1E7] border-white/15",
    cta: "bg-[#F6F1E7] text-[#0F2A24] border-[#0F2A24] hover:bg-[#E6A23C]",
  },
  {
    surface: "bg-[#E6A23C] text-[#0F2A24] border-[#0F2A24]/20",
    desc: "text-[#0F2A24]/85",
    pill: "bg-[#F6F1E7]/75 text-[#0F2A24] border-[#0F2A24]/15",
    cta: "bg-[#0F2A24] text-[#F6F1E7] border-[#0F2A24] hover:bg-[#173B32]",
  },
  {
    surface: "bg-[#CFD8C8] text-[#0F2A24] border-[#0F2A24]/15",
    desc: "text-[#283B30]",
    pill: "bg-[#F6F1E7]/85 text-[#0F2A24] border-[#0F2A24]/15",
    cta: "bg-[#0F2A24] text-[#F6F1E7] border-[#0F2A24] hover:bg-[#E6A23C] hover:text-[#0F2A24]",
  },
] as const;

function formatRupiah(price?: number | null) {
  if (!price) return null;
  return `RP ${new Intl.NumberFormat("id-ID", {
    maximumFractionDigits: 0,
  }).format(price)}`;
}

export default function MenuCatalogClient({
  initialMenus,
  initialSearch = "",
}: {
  initialMenus: PublicMenuItem[];
  initialSearch?: string;
}) {
  const [category, setCategory] = useState<string>("all");
  const [query, setQuery] = useState(initialSearch);

  const filteredMenus = useMemo(() => {
    const q = query.trim().toLowerCase();
    return initialMenus.filter((item) => {
      const matchCategory = category === "all" || item.category === category;
      const matchQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description?.toLowerCase().includes(q);
      return matchCategory && matchQuery;
    });
  }, [initialMenus, category, query]);

  return (
    <div className="space-y-8">
      {/* Toolbar Filter + Search ala Home */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          {CATEGORIES.map((tab) => {
            const active = category === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setCategory(tab.key)}
                className={`cursor-pointer rounded-full px-4 py-2 font-sans text-xs font-bold transition sm:text-sm ${
                  active
                    ? "bg-[#0F2A24] text-[#F6F1E7] shadow-sm"
                    : "border border-[#0F2A24]/25 bg-[#F6F1E7]/80 text-[#0F2A24] hover:bg-[#0F2A24]/10"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari nama menu..."
            className="h-10 w-full rounded-full border border-[#0F2A24]/20 bg-[#F6F1E7] px-4 font-sans text-sm text-[#0F2A24] placeholder:text-[#5B7064] focus:border-[#0F2A24] focus:outline-none sm:w-64"
          />
        </div>
      </div>

      {/* Grid Pop-Out Cards */}
      {filteredMenus.length === 0 ? (
        <div className="rounded-3xl border border-[#0F2A24]/15 bg-[#F2EEE3] px-6 py-14 text-center">
          <p className="font-serif text-xl font-bold text-[#0F2A24]">
            Menu tidak ditemukan
          </p>
          <button
            type="button"
            onClick={() => {
              setCategory("all");
              setQuery("");
            }}
            className="mt-4 cursor-pointer rounded-full bg-[#0F2A24] px-5 py-2 text-xs font-bold text-[#F6F1E7]"
          >
            Reset Filter
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-x-6 gap-y-24 pt-16 sm:grid-cols-2 lg:grid-cols-3">
          {filteredMenus.map((item, idx) => {
            const theme = CARD_THEMES[idx % CARD_THEMES.length];
            const priceLabel = formatRupiah(
              (item as PublicMenuItem & { price?: number | null }).price
            );
            const waText = encodeURIComponent(
              `Halo Kopi Lembur, saya mau pesan ${item.name}.`
            );

            return (
              <ScrollReveal
                key={item.id ?? item.name}
                delayMs={(idx % 3) * 70}
                yOffset={22}
                className="h-full"
              >
                <article
                  className={`group relative flex h-full flex-col rounded-[28px] border px-6 pt-28 pb-6 shadow-md transition duration-300 hover:-translate-y-1.5 hover:shadow-xl ${theme.surface}`}
                >
                  {/* Gelas Pop-Out */}
                  <div className="pointer-events-none absolute -top-16 left-1/2 z-10 flex h-44 w-44 -translate-x-1/2 items-end justify-center">
                    <img
                      src={item.imageUrl || "/img/Americano.webp"}
                      alt={item.name}
                      className="max-h-full w-auto object-contain drop-shadow-[0_18px_20px_rgba(0,0,0,0.28)] transition duration-500 group-hover:-translate-y-1.5 group-hover:scale-105"
                    />
                  </div>

                  {/* Badge Best Seller */}
                  {item.isBestSeller && (
                    <span className="absolute right-4 top-4 rounded-full bg-[#F6F1E7] px-2.5 py-0.5 font-sans text-[10px] font-black uppercase tracking-wider text-[#0F2A24] shadow-sm">
                      Best Seller
                    </span>
                  )}

                  {/* Judul & Deskripsi */}
                  <h2 className="font-serif text-2xl font-bold tracking-tight">
                    {item.name}
                  </h2>
                  <p
                    className={`mt-2 flex-1 font-sans text-sm leading-relaxed ${theme.desc}`}
                  >
                    {item.description}
                  </p>

                  {/* Pill Kategori & Harga */}
                  <div className="mt-5 flex flex-wrap items-center gap-2">
                    <span
                      className={`rounded-full border px-3 py-1 font-sans text-[11px] font-bold uppercase tracking-wider ${theme.pill}`}
                    >
                      {CATEGORY_LABEL[item.category] ?? item.category}
                    </span>
                    {priceLabel && (
                      <span
                        className={`rounded-full border px-3 py-1 font-sans text-[11px] font-extrabold tracking-wider ${theme.pill}`}
                      >
                        {priceLabel}
                      </span>
                    )}
                  </div>

                  {/* Tombol + Order
                  <div className="mt-5">
                    <a
                      href={`https://wa.me/6285333110958?text=${waText}`}
                      target="_blank"
                      rel="noreferrer"
                      className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 font-sans text-xs font-extrabold transition ${theme.cta}`}
                    >
                      <span>+ Order</span>
                    </a>
                  </div> */}
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      )}
    </div>
  );
}