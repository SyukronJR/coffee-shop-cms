// src/components/public/CoffeeMoodSection.tsx
"use client";

import { useState } from "react";
import Link from "next/link";

const MOODS = [
  {
    id: "fokus",
    label: "Butuh Fokus",
    badge: "Best for Work",
    title: "Americano / Espresso",
    description:
      "Ekstraksi biji kopi Jawa Barat tanpa gula untuk menjaga fokus dan energi selama jam lembur maupun rapat panjang.",
    image: "/img/menu/Americano.webp",
  },
  {
    id: "creamy",
    label: "Suka Creamy",
    badge: "Favorit",
    title: "Kopi Susu Gula Aren",
    description:
      "Perpaduan espresso bold, susu segar yang creamy, dan manis legit gula aren asli yang ramah di lidah.",
    image: "/img/menu/Kopi_Susu_Gula_Aren.webp",
  },
  {
    id: "santai",
    label: "Sore Santai",
    badge: "Smooth",
    title: "Caramel Latte",
    description:
      "Sentuhan karamel hangat berpadu dengan espresso lembut, pas menemani obrolan sore atau waktu istirahat.",
    image: "/img/menu/Caramel_Lattee.webp",
  },
  {
    id: "nonkopi",
    label: "Non Kopi",
    badge: "No Caffeine",
    title: "Chocolate Hazelnut",
    description:
      "Cokelat pekat berpadu aroma hazelnut gurih—pilihan tepat saat ingin minuman hangat atau dingin tanpa kafein.",
    image: "/img/menu/Chocolate_Hazelnut.webp",
  },
];

export default function CoffeeMoodSection() {
  const [activeMood, setActiveMood] = useState(MOODS[0]);

  return (
    <section className="bg-coffee-pattern-cream relative bg-[#E9E2D2] py-20 text-[#0F2A24] sm:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-12">
        {/* Kiri: Pilihan Mood */}
        <div className="lg:col-span-5">
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#8C6D3F]">
            Rekomendasi Kami
          </p>
          <h2 className="mt-2 font-serif text-3xl font-bold leading-tight text-[#0F2A24] sm:text-4xl">
            What&apos;s Your
            <br />
            Coffee Mood?
          </h2>
          <p className="mt-3 font-sans text-sm leading-relaxed text-[#4E5E55]">
            Pilih suasana hatimu hari ini, dan biar kami rekomendasikan seduhan
            yang paling pas.
          </p>

          <div className="mt-6 flex flex-wrap gap-2.5">
            {MOODS.map((mood) => {
              const isActive = mood.id === activeMood.id;
              return (
                <button
                  key={mood.id}
                  type="button"
                  onClick={() => setActiveMood(mood)}
                  className={`cursor-pointer rounded-full border px-4 py-2 font-sans text-xs font-semibold transition ${
                    isActive
                      ? "border-[#0F2A24] bg-[#0F2A24] text-[#F2EEE3]"
                      : "border-[#0F2A24]/25 bg-[#F6F1E7] text-[#0F2A24] hover:border-[#0F2A24]"
                  }`}
                >
                  {mood.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Kanan: Kartu Preview */}
        <div className="lg:col-span-7">
          <div className="relative overflow-hidden rounded-3xl bg-[#0F2A24] p-7 text-[#F2EEE3] shadow-lg sm:p-10">
            <div className="grid items-center gap-6 sm:grid-cols-12">
              <div className="sm:col-span-7">
                <span className="inline-block rounded-full bg-[#E6A23C] px-3 py-1 font-sans text-[11px] font-bold uppercase tracking-wider text-[#0F2A24]">
                  {activeMood.badge}
                </span>
                <h3 className="mt-4 font-serif text-2xl font-bold text-[#F2EEE3] sm:text-3xl">
                  {activeMood.title}
                </h3>
                <p className="mt-3 font-sans text-sm leading-relaxed text-[#DCE6E0]">
                  {activeMood.description}
                </p>
                <div className="mt-6">
                  <Link
                    href="/menu"
                    className="inline-flex items-center gap-2 rounded-full bg-[#F2EEE3] px-5 py-2.5 font-sans text-xs font-bold text-[#0F2A24] transition hover:bg-[#E6A23C]"
                  >
                    <span>Lihat di Menu</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>

              <div className="flex justify-center sm:col-span-5">
                <img
                  src={activeMood.image}
                  alt={activeMood.title}
                  className="h-65 w-auto object-contain drop-shadow-[0_18px_28px_rgba(0,0,0,0.45)] transition-all duration-300 sm:h-72"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}