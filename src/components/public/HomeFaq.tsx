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
      "Kopi Lembur buka setiap hari pukul 10.00 – 22.00 WIB di Pamulang, Kota Tangerang Selatan, Banten. Cek halaman Kontak untuk petunjuk arah Google Maps.",
  },
];

export default function HomeFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section className="bg-[#F2EEE3] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Kiri: Judul & Deskripsi */}
          <div className="lg:col-span-4">
            <p className="text-sm font-medium text-[#5B7767]">Tanya jawab</p>
            <h2 className="mt-3 text-3xl font-bold leading-tight text-[#1F3B2D] sm:text-4xl">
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
              return (
                <div key={item.question} className="py-5">
                  <button
                    type="button"
                    onClick={() => toggle(index)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 text-left"
                    aria-expanded={isOpen}
                  >
                    <span className="text-base font-bold text-[#14281D] sm:text-lg">
                      {item.question}
                    </span>
                    <span
                      className="flex h-7 w-7 shrink-0 items-center justify-center text-2xl font-light text-[#1F3B2D] transition-transform"
                      aria-hidden="true"
                    >
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>

                  {isOpen && (
                    <p className="mt-3 pr-8 text-sm leading-relaxed text-[#4E5E55]">
                      {item.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
