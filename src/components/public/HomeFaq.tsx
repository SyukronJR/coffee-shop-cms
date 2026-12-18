// src/components/public/HomeFaq.tsx
"use client";

import { useState } from "react";

const FAQ_ITEMS = [
  {
    question: "Apakah Kopi Lembur melayani pemesanan untuk acara atau kantor?",
    answer:
      "Tentu! Kami melayani pesanan jumlah besar untuk rapat, acara kantor, maupun kumpul komunitas. Silakan hubungi kami melalui WhatsApp atau halaman Kontak untuk informasi paket.",
  },
  {
    question: "Biji kopi apa yang digunakan oleh Kopi Lembur?",
    answer:
      "Kami menggunakan biji kopi pilihan langsung dari petani lokal Jawa Barat, disangrai segar untuk menjaga karakter aroma dan rasa otentik di setiap cangkir.",
  },
  {
    question: "Apakah tersedia pilihan menu non-kopi atau gula lebih sedikit?",
    answer:
      "Ya, kami menyediakan varian Non Kopi seperti Chocolate Hazelnut dan minuman segar lainnya. Anda juga bisa menyesuaikan tingkat kemanisan (less sugar / normal) saat memesan.",
  },
  {
    question: "Bagaimana jam operasional dan lokasi Kopi Lembur?",
    answer:
      "Kopi Lembur buka setiap hari pukul 08.30 – 21.00 WIB di Pamulang, Kota Tangerang Selatan, Banten. Cek halaman Kontak untuk petunjuk arah Google Maps.",
  },
];

export default function HomeFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section className="bg-coffee-pattern-cream bg-[#F2EEE3] pb-20 sm:pb-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Garis Putus-putus Pembatas Coffee Mood & FAQ */}
        <div className="mb-14 border-t border-dashed border-[#183629]/30 pt-5 sm:mb-16">
          <p className="flex items-center gap-2.5 font-sans text-xs font-medium text-[#2D4035]">
          </p>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Kiri: Judul & Deskripsi */}
          <div className="lg:col-span-4">
            <p className="text-sm font-medium text-[#5B7767]">Tanya jawab</p>
            <h2 className="mt-3 font-serif text-3xl font-bold leading-tight text-[#1F3B2D] sm:text-4xl">
              Pertanyaan
              <br />
              yang sering diajukan
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#4E5E55]">
              Jawaban singkat seputar menu, pemesanan, dan kunjungan ke Kopi
              Lembur.
            </p>
          </div>

          {/* Kanan: Accordion */}
          <div className="divide-y divide-[#DFD9CC] border-y border-[#DFD9CC] lg:col-span-8">
            {FAQ_ITEMS.map((item, index) => {
              const isOpen = openIndex === index;
              const panelId = `faq-panel-${index}`;

              return (
                <div key={item.question} className="py-5">
                  <button
                    type="button"
                    onClick={() => toggle(index)}
                    className="group flex w-full cursor-pointer items-center justify-between gap-4 text-left"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                  >
                    <span className="text-base font-bold text-[#14281D] transition-colors group-hover:text-[#1F3B2D] sm:text-lg">
                      {item.question}
                    </span>
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center text-2xl font-light text-[#1F3B2D] transition-transform duration-300 ease-out ${
                        isOpen ? "rotate-45 text-[#8C6D3F]" : "rotate-0"
                      }`}
                      aria-hidden="true"
                    >
                      +
                    </span>
                  </button>

                  <div
                    id={panelId}
                    className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p
                        className={`pr-8 text-sm leading-relaxed text-[#4E5E55] transition-all duration-300 ease-out ${
                          isOpen
                            ? "translate-y-0 pt-3 opacity-100"
                            : "-translate-y-1.5 pt-0 opacity-0"
                        }`}
                      >
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}