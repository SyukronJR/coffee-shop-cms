// src/app/page.tsx
import { Suspense } from "react";
import Link from "next/link";
import PublicHeader from "@/components/public/PublicHeader";
import PublicFooter from "@/components/public/PublicFooter";
import CoffeeMoodSection from "@/components/public/CoffeeMoodSection";
import HomeFaq from "@/components/public/HomeFaq";
import LineupSection from "@/components/public/LineupSection";
import {
  getActiveSocials,
  getPublicCompanyProfile,
  getPublicMenus,
  type PublicCompanyProfile,
  type PublicMenuItem,
  type PublicSocialItem,
} from "@/lib/public-data";

const CATEGORY_LABEL = {
  kopi_hitam: "Kopi Hitam",
  kopi_susu: "Kopi Susu",
  non_kopi: "Non Kopi",
} as const;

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

// Palet bergantian untuk 3 kartu Best Seller
const CARD_THEMES = [
  {
    bg: "bg-[#0F2A24]",
    text: "text-[#F2EEE3]",
    subText: "text-[#DCE6E0]",
    badge: "bg-[#D8B67A] text-[#0F2A24]",
    button: "bg-[#F2EEE3] text-[#0F2A24] hover:bg-[#D8B67A]",
  },
  {
    bg: "bg-[#E0A43E]",
    text: "text-[#0F2A24]",
    subText: "text-[#0F2A24]/80",
    badge: "bg-[#0F2A24] text-[#F2EEE3]",
    button: "bg-[#0F2A24] text-[#F2EEE3] hover:bg-[#173B32]",
  },
  {
    bg: "bg-[#DCE3D4]",
    text: "text-[#0F2A24]",
    subText: "text-[#3B4E44]",
    badge: "bg-[#0F2A24] text-[#F2EEE3]",
    button: "bg-[#0F2A24] text-[#F2EEE3] hover:bg-[#173B32]",
  },
] as const;

const COMPARISON_OUR = [
  "100% biji kopi pilihan petani lokal Jawa Barat",
  "Disangrai segar (roasted fresh) setiap minggu",
  "Racikan konsisten untuk fokus & jam lembur",
  "Gula aren asli tanpa pemanis buatan",
  "Harga bersahabat untuk mahasiswa & pekerja",
];

const COMPARISON_USUAL = [
  "Biji campuran tanpa asal-usul yang jelas",
  "Stok lama disimpan berbulan-bulan",
  "Rasa tidak konsisten dan terlalu encer",
  "Menggunakan sirup pemanis berlebih",
  "Harga mahal tidak sebanding kualitas",
];

function HomeContent({
  menus,
  profile,
  socials,
}: {
  menus: PublicMenuItem[];
  profile: PublicCompanyProfile | null;
  socials: PublicSocialItem[];
}) {
  const bestSellers = menus.filter((m) => m.isBestSeller);
  const otherMenus = menus.filter((m) => !m.isBestSeller);
  const displayMenus = [...bestSellers, ...otherMenus].slice(0, 3);

  const visionCopy =
    profile?.visionText ||
    "Menghadirkan cita rasa asli kampung halaman dari Jawa Barat ke setiap cangkir kopi, dan menjadi simbol kehangatan, kebersamaan, serta kebanggaan lokal.";

  const missionCopy =
    profile?.missionList?.[0] ||
    "Menyajikan berbagai jenis biji kopi khas Jawa Barat dengan cita rasa otentik yang mencerminkan kekayaan alam dan budaya daerah.";

  const tickerText =
    "100% BIJI KOPI JAWA BARAT  •  ROASTED FRESH  •  SEDUH SETIAP HARI  •  KOPI LEMBUR  •  ";

  return (
    <>
      <main className="flex-1 overflow-x-clip">
       {/* 1. Hero Section (Sage + Pola Biji Kopi) */}
        <section className="bg-coffee-pattern-sage relative overflow-hidden pt-28 pb-20 text-[#183629] sm:pt-32 sm:pb-28">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
            {/* Kiri: Teks */}
            <div className="space-y-5 lg:col-span-6">
          

              {/* Headline Tebal */}
              <h1 className="font-display text-5xl font-black leading-[1.03] tracking-tight text-[#183629] sm:text-6xl lg:text-[70px]">
                Bangkitkan
                <br />
                fokusmu
                <span className="ml-1 inline-block h-3.5 w-3.5 rounded-full bg-[#E6A23C]" />
              </h1>

              {/* Sub-headline Tulisan Tangan + Stabilo */}
              <p className="inline-block bg-[#E6A23C] px-2.5 py-0.5 font-hand text-2xl font-bold text-[#183629] sm:text-4xl">
                Seduh hangat Kopi Lembur.
              </p>

              <p className="max-w-md font-sans text-sm leading-relaxed text-[#2D4035] sm:text-base">
                Biji pilihan dari petani lokal, disangrai segar setiap minggu.
                Tarik kursimu dan biarkan aroma kopi menemani lemburmu hari ini.
              </p>

              {/* 2 Tombol Pill */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href="/menu"
                  className="inline-flex items-center gap-2 rounded-full bg-[#183629] px-6 py-3 font-sans text-sm font-bold text-[#F1F0E8] transition hover:bg-[#0F241B]"
                >
                  <span>Explore Menu</span>
                  <span aria-hidden="true">→</span>
                </Link>

                <a
                  href="https://wa.me/6285333110958"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border-2 border-[#183629] bg-transparent px-6 py-2.5 font-sans text-sm font-bold text-[#183629] transition hover:bg-[#183629] hover:text-[#F1F0E8]"
                >
                  <span>Pesan Sekarang</span>
                </a>
              </div>

              {/* 3 Perk Mini dengan Ikon Biji Kopi */}
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-3 font-sans text-xs font-semibold text-[#183629]">
                {[
                  "Roasted setiap minggu",
                  "Gula aren asli",
                  "Harga bersahabat",
                ].map((perk) => (
                  <span key={perk} className="inline-flex items-center gap-1.5">
                    <svg
                      className="h-3.5 w-3.5 fill-[#183629]"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path d="M12 2C7.58 2 4 6.48 4 12s3.58 10 8 10 8-4.48 8-10S16.42 2 12 2zm-.5 17.9C9.3 17.4 10 14 12 12s2.7-5.4.5-7.9C15.9 4.5 18 7.9 18 12s-2.1 7.5-6.5 7.9z" />
                    </svg>
                    {perk}
                  </span>
                ))}
              </div>
            </div>

            {/* Kanan: Arch Hijau + Gambar + Stempel Bulat */}
            <div className="relative flex justify-center lg:col-span-6">
              <div className="relative flex h-[390px] w-full max-w-md items-end justify-center sm:h-[450px]">
                {/* Lengkungan Hijau Gelap */}
                <div
                  className="absolute bottom-0 h-[86%] w-[78%] rounded-t-full bg-[#183629]"
                  aria-hidden="true"
                />

                {/* Stempel Bulat Kuning-Oranye */}
                <div className="absolute top-6 right-4 z-20 flex h-24 w-24 rotate-12 flex-col items-center justify-center rounded-full border-2 border-[#183629] bg-[#E6A23C] text-center font-sans text-[10px] font-black uppercase leading-tight tracking-wider text-[#183629] shadow-md sm:right-2">
                  <span>• Fresh •</span>
                  <svg
                    className="my-0.5 h-5 w-5 fill-[#183629]"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M12 2C7.58 2 4 6.48 4 12s3.58 10 8 10 8-4.48 8-10S16.42 2 12 2zm-.5 17.9C9.3 17.4 10 14 12 12s2.7-5.4.5-7.9C15.9 4.5 18 7.9 18 12s-2.1 7.5-6.5 7.9z" />
                  </svg>
                  <span>Roasted</span>
                </div>

                {/* Cangkir Kopi */}
                <img
                  src="/img/HERO.webp"
                  alt="Tuangan Kopi Lembur ke dalam cangkir"
                  className="relative z-10 h-full w-auto scale-130 object-contain object-bottom drop-shadow-[0_28px_40px_rgba(0,0,0,0.42)]"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 2. Double-Crossed Marquee Strip (Oranye & Hijau Gelap) */}
        <div className="relative z-20 -my-6 overflow-x-clip py-6">
          {/* Pita Belakang (Oranye, miring kanan) */}
          <div className="rotate-[1.5deg] bg-[#E6A23C] py-2.5 text-[#183629] shadow-sm">
            <div className="animate-marquee-reverse whitespace-nowrap font-sans text-xs font-black uppercase tracking-[0.16em]">
              <span>
                KOPI TUBRUK LEMBUR &nbsp;☕&nbsp; MATCHA VANILLA &nbsp;☕&nbsp;
                CARAMEL LATTE &nbsp;☕&nbsp; GULA AREN ASLI &nbsp;☕&nbsp;
              </span>
              <span>
                KOPI TUBRUK LEMBUR &nbsp;☕&nbsp; MATCHA VANILLA &nbsp;☕&nbsp;
                CARAMEL LATTE &nbsp;☕&nbsp; GULA AREN ASLI &nbsp;☕&nbsp;
              </span>
            </div>
          </div>

          {/* Pita Depan (Hijau Gelap, miring kiri) */}
          <div className="-mt-7 -rotate-[1.5deg] bg-[#183629] py-2.5 text-[#F1F0E8] shadow-md">
            <div className="animate-marquee whitespace-nowrap font-sans text-xs font-black uppercase tracking-[0.16em]">
              <span>
                100% BIJI KOPI JAWA BARAT &nbsp;•&nbsp; ROASTED FRESH
                &nbsp;•&nbsp; SEDUH SETIAP HARI &nbsp;•&nbsp; KOPI LEMBUR
                &nbsp;•&nbsp;
              </span>
              <span>
                100% BIJI KOPI JAWA BARAT &nbsp;•&nbsp; ROASTED FRESH
                &nbsp;•&nbsp; SEDUH SETIAP HARI &nbsp;•&nbsp; KOPI LEMBUR
                &nbsp;•&nbsp;
              </span>
            </div>
          </div>
        </div>

        {/* 3. Menu Favorit / The line-up */}
        <LineupSection menus={menus} />

        {/* 2. Marquee Ticker Strip */}
        <div className="relative z-20 -my-3 overflow-hidden border-y border-[#0F2A24]/20 bg-[#D8B67A] py-3 text-[#0F2A24] shadow-xs">
          <div className="animate-marquee whitespace-nowrap font-sans text-xs font-extrabold uppercase tracking-[0.18em]">
            <span>{tickerText}</span>
            <span>{tickerText}</span>
            <span>{tickerText}</span>
            <span>{tickerText}</span>
          </div>
        </div>

        {/* 3. Best Seller Kopi Lembur (3 Kartu Warna Berbeda) */}
        <section className="bg-[#F6F1E7] py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="mb-14 text-center">
              <h2 className="font-serif text-3xl font-bold tracking-tight text-[#0F2A24] sm:text-4xl">
                Best Seller Kopi Lembur
              </h2>
              <p className="mt-2 font-sans text-sm text-[#4E5E55]">
                Pilihan menu terfavorit yang paling dicari pelanggan kami.
              </p>
            </div>

            {displayMenus.length === 0 ? (
              <p className="text-center font-sans text-sm text-[#4E5E55]">
                Menu belum tersedia. Tambahkan melalui halaman Admin Panel.
              </p>
            ) : (
              <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
                {displayMenus.map((item, idx) => {
                  const theme = CARD_THEMES[idx % CARD_THEMES.length];
                  return (
                    <article
                      key={item.id}
                      className={`group flex flex-col justify-between rounded-3xl p-6 transition hover:-translate-y-1 ${theme.bg} ${theme.text}`}
                    >
                      <div>
                        <div className="relative -mt-14 mb-4 flex h-44 items-end justify-center">
                          <img
                            src={getMenuImage(item.name, item.imageUrl)}
                            alt={item.name}
                            className="h-full w-auto object-contain drop-shadow-[0_14px_20px_rgba(0,0,0,0.28)] transition duration-300 group-hover:scale-105"
                          />
                        </div>

                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`rounded-full px-3 py-1 font-sans text-[10px] font-bold uppercase tracking-wider ${theme.badge}`}
                          >
                            {CATEGORY_LABEL[item.category]}
                          </span>
                          <span className="font-sans text-sm font-bold tabular-nums">
                            Rp {item.price.toLocaleString("id-ID")}
                          </span>
                        </div>

                        <h3 className="mt-4 font-serif text-2xl font-bold">
                          {item.name}
                        </h3>
                        {item.description && (
                          <p
                            className={`mt-2 font-sans text-xs leading-relaxed ${theme.subText}`}
                          >
                            {item.description}
                          </p>
                        )}
                      </div>

                      <div className="mt-6">
                        <Link
                          href="/menu"
                          className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-sans text-xs font-bold transition ${theme.button}`}
                        >
                          <span>Order</span>
                          <span aria-hidden="true">→</span>
                        </Link>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* 4. Kopi Lembur vs. Kopi Biasa */}
        <section className="bg-[#0F2A24] py-20 text-[#F2EEE3] sm:py-24">
          <div className="mx-auto max-w-5xl px-5 sm:px-8">
            <h2 className="text-center font-serif text-3xl font-bold tracking-tight sm:text-4xl">
              Kopi Lembur vs. Kopi Biasa
            </h2>

            <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
              {/* Kolom Kiri: Kopi Lembur */}
              <div className="rounded-3xl border border-[#D8B67A]/35 bg-[#173B32] p-7">
                <div className="mb-5 flex items-center justify-between border-b border-[#D8B67A]/20 pb-4">
                  <h3 className="font-serif text-2xl font-bold text-[#F2EEE3]">
                    Kopi Lembur
                  </h3>
                  <span className="rounded-full bg-[#D8B67A] px-3 py-1 font-sans text-[11px] font-bold uppercase text-[#0F2A24]">
                    Pilihan Tepat
                  </span>
                </div>
                <ul className="space-y-3 font-sans text-sm">
                  {COMPARISON_OUR.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 rounded-xl bg-[#F2EEE3] px-4 py-3 font-medium text-[#0F2A24]"
                    >
                      <span className="font-bold text-[#1F3B2D]">✓</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Kolom Kanan: Kopi Biasa */}
              <div className="rounded-3xl border border-white/10 bg-[#0F2A24] p-7">
                <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-4">
                  <h3 className="font-serif text-2xl font-semibold text-[#8FA39B]">
                    Kopi Biasa
                  </h3>
                  <span className="rounded-full border border-white/20 px-3 py-1 font-sans text-[11px] font-semibold uppercase text-[#8FA39B]">
                    Umumnya
                  </span>
                </div>
                <ul className="space-y-3 font-sans text-sm">
                  {COMPARISON_USUAL.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 rounded-xl border border-white/10 px-4 py-3 text-[#8FA39B]"
                    >
                      <span className="font-bold text-[#C97B63]">✕</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 5. What's Your Coffee Mood? (Interactive) */}
        <CoffeeMoodSection />

        {/* 6. About Us / Melayani Dari 2025 */}
        <section className="bg-[#F6F1E7] py-20 text-[#0F2A24] sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="grid items-center gap-12 lg:grid-cols-12">
              <div className="flex justify-center lg:col-span-5">
                <div className="relative flex h-80 w-80 items-center justify-center rounded-full bg-[#0F2A24] p-8 shadow-lg">
                  <img
                    src="/img/about.png"
                    alt="Percikan kopi ke dalam cangkir Kopi Lembur"
                    className="max-h-72 w-auto object-contain"
                  />
                </div>
              </div>

              <div className="space-y-6 lg:col-span-7">
                <p className="font-sans text-xs font-semibold uppercase tracking-[0.22em] text-[#8C6D3F]">
                  ABOUT US
                </p>
                <h2 className="font-serif text-3xl font-bold tracking-tight text-[#0F2A24] sm:text-4xl">
                  Melayani Dari 2025
                </h2>

                <div className="grid gap-5 sm:grid-cols-2">
                  <article className="rounded-2xl border border-[#DFD8C8] bg-[#FAF8F3] p-6">
                    <h3 className="font-serif text-xl font-bold text-[#0F2A24]">
                      Visi Kami
                    </h3>
                    <p className="mt-2 font-sans text-xs leading-relaxed text-[#4E5E55]">
                      {visionCopy}
                    </p>
                  </article>

                  <article className="rounded-2xl border border-[#DFD8C8] bg-[#FAF8F3] p-6">
                    <h3 className="font-serif text-xl font-bold text-[#0F2A24]">
                      Misi Kami
                    </h3>
                    <p className="mt-2 font-sans text-xs leading-relaxed text-[#4E5E55]">
                      {missionCopy}
                    </p>
                  </article>
                </div>

                <div>
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-2 rounded-full bg-[#0F2A24] px-6 py-3 font-sans text-xs font-semibold text-[#F2EEE3] transition hover:bg-[#173B32]"
                  >
                    <span>Selengkapnya Tentang Kami</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 7. FAQ Section */}
        <HomeFaq />

        {/* 8. CTA Banner */}
        <section className="bg-[#F6F1E7] py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="relative overflow-hidden rounded-3xl bg-[#0F2A24] px-6 py-16 text-center text-[#F2EEE3] shadow-lg sm:px-12 sm:py-20">
              <img
                src="/img/banner.jpg"
                alt="Suasana Kopi Lembur"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-[#0F2A24]/70"
                aria-hidden="true"
              />

              <div className="relative z-10 mx-auto max-w-2xl">
                <h2 className="font-serif text-2xl font-bold tracking-tight text-[#F2EEE3] sm:text-4xl">
                  Siap untuk seduhan kopi terbaik?
                </h2>
                <p className="mt-3 font-sans text-sm leading-relaxed text-[#DCE6E0] sm:text-base">
                  Dari kopi susu gula aren hingga seduhan klasik pilihan, kami
                  siap menemani momen santai dan lemburmu hari ini.
                </p>

                <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
                  <a
                    href="https://wa.me/6285333110958"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#D8B67A] px-7 py-3 font-sans text-sm font-bold text-[#0F2A24] shadow-sm transition hover:bg-[#F2EEE3]"
                  >
                    <span>Pesan Sekarang</span>
                  </a>

                  <Link
                    href="/menu"
                    className="inline-flex items-center justify-center rounded-full border border-[#F2EEE3]/40 bg-transparent px-7 py-3 font-sans text-sm font-semibold text-[#F2EEE3] transition hover:border-[#D8B67A] hover:bg-[#D8B67A]/15"
                  >
                    Lihat Menu
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <PublicFooter profile={profile} socials={socials} />
    </>
  );
}

async function DynamicHomeWrapper() {
  const [menus, profile, socials] = await Promise.all([
    getPublicMenus(),
    getPublicCompanyProfile(),
    getActiveSocials(),
  ]);

  return <HomeContent menus={menus} profile={profile} socials={socials} />;
}

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F6F1E7] text-[#0F2A24]">
      <PublicHeader />
      <Suspense
        fallback={
          <main className="flex min-h-[70vh] flex-1 items-center justify-center bg-[#0F2A24] font-sans text-sm text-[#DCE6E0]">
            Memuat Kopi Lembur...
          </main>
        }
      >
        <DynamicHomeWrapper />
      </Suspense>
    </div>
  );
}