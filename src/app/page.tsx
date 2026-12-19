// src/app/page.tsx
import { Suspense } from "react";
import Link from "next/link";
import PublicHeader from "@/components/public/PublicHeader";
import PublicFooter from "@/components/public/PublicFooter";
import CoffeeMoodSection from "@/components/public/CoffeeMoodSection";
import HomeFaq from "@/components/public/HomeFaq";
import LineupSection from "@/components/public/LineupSection";
import ScrollReveal from "@/components/public/ScrollReveal";
import {
  getActiveSocials,
  getPublicCompanyProfile,
  getPublicMenus,
  type PublicCompanyProfile,
  type PublicMenuItem,
  type PublicSocialItem,
} from "@/lib/public-data";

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
  return (
    <>
      <main className="flex-1 overflow-x-clip">
        {/* 1. Hero Section (Sage + Pola Biji Kopi) */}
        <section className="bg-coffee-pattern-sage relative overflow-hidden pt-28 pb-20 text-[#183629] sm:pt-32 sm:pb-28">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
            {/* Kiri: Teks */}
            <ScrollReveal immediate delayMs={0} yOffset={20} className="space-y-5 lg:col-span-6">
              <h1 className="font-display text-5xl font-black leading-[1.03] tracking-tight text-[#183629] sm:text-6xl lg:text-[70px]">
                Bangkitkan
                <br />
                fokusmu
                <span className="ml-1 inline-block h-3.5 w-3.5 rounded-full bg-[#E6A23C]" />
              </h1>

              <p className="inline-block bg-[#E6A23C] px-2.5 py-0.5 font-hand text-2xl font-bold text-[#183629] sm:text-4xl">
                Seduh hangat Kopi Lembur.
              </p>

              <p className="max-w-md font-sans text-sm leading-relaxed text-[#2D4035] sm:text-base">
                Biji pilihan dari petani lokal, disangrai segar setiap minggu.
                Tarik kursimu dan biarkan aroma kopi menemani lemburmu hari ini.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href="/menu"
                  className="inline-flex items-center gap-2 rounded-full bg-[#183629] px-6 py-3 font-sans text-sm font-bold text-[#F1F0E8] transition hover:bg-[#0F241B]"
                >
                  <span>Explore Menu</span>
                  <span aria-hidden="true">→</span>
                </Link>

                <a
                  href="https://wa.me/6282213185529"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border-2 border-[#183629] bg-transparent px-6 py-2.5 font-sans text-sm font-bold text-[#183629] transition hover:bg-[#183629] hover:text-[#F1F0E8]"
                >
                  <span>Pesan Sekarang</span>
                </a>
              </div>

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
            </ScrollReveal>

            {/* Kanan: Arch Hijau + Gambar + Stempel Bulat */}
            <ScrollReveal immediate delayMs={180} yOffset={24} className="relative flex justify-center lg:col-span-6">
              <div className="relative flex h-[390px] w-full max-w-md items-end justify-center sm:h-[450px]">
                <div
                  className="absolute bottom-7 h-[86%] w-[78%] rounded-t-full bg-[#183629]"
                  aria-hidden="true"
                />

                {/* Stempel Bulat Kuning-Oranye */}
                <div className="absolute top-8 right-6 z-20 flex h-20 w-20 rotate-12 flex-col items-center justify-center rounded-full border-2 border-[#183629] bg-[#E6A23C] text-center font-sans text-[10px] font-black uppercase leading-tight tracking-wider text-[#183629] shadow-md sm:top-8 sm:right-2 sm:h-24 sm:w-24 sm:text-[12px]">
                  <span>Fresh</span>
                  <svg
                    className="my-0.5 h-4 w-4 fill-[#183629] sm:h-5 sm:w-5"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M12 2C7.58 2 4 6.48 4 12s3.58 10 8 10 8-4.48 8-10S16.42 2 12 2zm-.5 17.9C9.3 17.4 10 14 12 12s2.7-5.4.5-7.9C15.9 4.5 18 7.9 18 12s-2.1 7.5-6.5 7.9z" />
                  </svg>
                  <span>Roasted</span>
                </div>

                <img
                  src="/img/HERO.webp"
                  alt="Tuangan Kopi Lembur ke dalam cangkir"
                  className="relative z-10 h-full w-auto scale-130 object-contain object-bottom drop-shadow-[0_28px_40px_rgba(0,0,0,0.42)]"
                />
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* 2. Double-Crossed Marquee Strip (Oranye & Hijau Gelap) */}
        <ScrollReveal
          immediate
          delayMs={260}
          yOffset={12}
          className="relative z-20 -my-5 overflow-x-clip py-5 sm:-my-6 sm:py-6"
        >
          {/* Pita Belakang (Oranye, miring kanan) */}
          <div className="-translate-y-2 rotate-[2.2deg] overflow-hidden bg-[#E6A23C] py-2.5 text-[#183629] shadow-sm sm:rotate-[1.5deg] sm:py-3">
            <div className="flex w-max animate-marquee-reverse items-center whitespace-nowrap font-sans text-xs font-black uppercase tracking-[0.16em] sm:text-base sm:tracking-[0.18em]">
              <div className="flex shrink-0 items-center">
                <span className="mx-6 sm:mx-7">KOPI TUBRUK LEMBUR</span>
                <span className="mx-6 sm:mx-7">MATCHA VANILLA</span>
                <span className="mx-6 sm:mx-7">CARAMEL LATTE</span>
                <span className="mx-6 sm:mx-7">GULA AREN ASLI</span>
              </div>
              <div className="flex shrink-0 items-center" aria-hidden="true">
                <span className="mx-6 sm:mx-7">KOPI TUBRUK LEMBUR</span>
                <span className="mx-6 sm:mx-7">MATCHA VANILLA</span>
                <span className="mx-6 sm:mx-7">CARAMEL LATTE</span>
                <span className="mx-6 sm:mx-7">GULA AREN ASLI</span>
              </div>
            </div>
          </div>

          {/* Pita Depan (Hijau Gelap, miring kiri) */}
          <div className="-mt-5 -rotate-[2.2deg] overflow-hidden bg-[#183629] py-2.5 text-[#F1F0E8] shadow-md sm:-mt-7 sm:-rotate-[1.5deg] sm:py-3">
            <div className="flex w-max animate-marquee items-center whitespace-nowrap font-sans text-xs font-black uppercase tracking-[0.16em] sm:text-base sm:tracking-[0.18em]">
              <div className="flex shrink-0 items-center">
                <span className="mx-6 sm:mx-7">100% BIJI KOPI JAWA BARAT</span>
                <span className="mx-6 sm:mx-7">ROASTED FRESH</span>
                <span className="mx-6 sm:mx-7">SEDUH SETIAP HARI</span>
                <span className="mx-6 sm:mx-7">KOPI LEMBUR</span>
              </div>
              <div className="flex shrink-0 items-center" aria-hidden="true">
                <span className="mx-6 sm:mx-7">100% BIJI KOPI JAWA BARAT</span>
                <span className="mx-6 sm:mx-7">ROASTED FRESH</span>
                <span className="mx-6 sm:mx-7">SEDUH SETIAP HARI</span>
                <span className="mx-6 sm:mx-7">KOPI LEMBUR</span>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* 3. Menu Favorit / The line-up */}
        <ScrollReveal yOffset={26}>
          <LineupSection menus={menus} />
        </ScrollReveal>

        {/* 4. Kopi Lembur vs. Kopi Biasa */}
        <section className="relative bg-[#0F2A24] text-[#F2EEE3]">
          <div
            className="pointer-events-none w-full overflow-hidden bg-coffee-pattern-cream leading-none"
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 1440 96"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              preserveAspectRatio="none"
              className="block h-10 w-full text-[#0F2A24] sm:h-14 md:h-16"
            >
              <path
                d="M0 36C240 88 480 88 720 44C960 0 1200 12 1440 52V96H0V36Z"
                fill="currentColor"
              />
            </svg>
          </div>

          <div className="mx-auto max-w-5xl px-5 pt-16 pb-20 sm:px-8 sm:pt-20 sm:pb-24">
            <ScrollReveal yOffset={18}>
              <h2 className="text-center font-serif text-3xl font-bold tracking-tight sm:text-4xl">
                Kopi Lembur vs. Kopi Biasa
              </h2>
            </ScrollReveal>

            <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
              <ScrollReveal delayMs={80} yOffset={24}>
                <div className="rounded-3xl border border-[#D8B67A]/35 bg-[#173B32] p-7">
                  <div className="mb-5 flex items-center justify-between border-b border-[#D8B67A]/20 pb-4">
                    <h3 className="font-serif text-2xl font-bold text-[#F2EEE3]">
                      Kopi Lembur
                    </h3>
                    <span className="rounded-full bg-[#E6A23C] px-3 py-1 font-sans text-[11px] font-bold uppercase text-[#0F2A24]">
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
              </ScrollReveal>

              <ScrollReveal delayMs={180} yOffset={24}>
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
              </ScrollReveal>
            </div>
          </div>

          <div
            className="pointer-events-none relative z-20 -mb-10 w-full overflow-hidden leading-none sm:-mb-14 md:-mb-16"
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 1440 96"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              preserveAspectRatio="none"
              className="block h-10 w-full sm:h-14 md:h-16"
            >
              <path
                d="M0 0H1440V52C1200 12 960 0 720 44C480 88 240 88 0 36V0Z"
                fill="#0F2A24"
              />
            </svg>
          </div>
        </section>

        {/* 5. What's Your Coffee Mood? */}
        <ScrollReveal yOffset={26} className="relative z-10">
          <CoffeeMoodSection />
        </ScrollReveal>

        {/* 7. FAQ Section */}
        <ScrollReveal yOffset={24}>
          <HomeFaq />
        </ScrollReveal>

        {/* 8. CTA Banner */}
        <section className="bg-coffee-pattern-cream bg-[#F6F1E7] pb-16 sm:pb-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="mb-14 border-t border-dashed border-[#183629]/30 pt-5 sm:mb-16">
              <p className="flex items-center gap-2.5 font-sans text-xs font-medium text-[#2D4035]" />
            </div>

            <ScrollReveal delayMs={60} yOffset={30}>
              <div className="relative overflow-hidden rounded-3xl bg-[#0F2A24] px-6 py-16 text-center text-[#F2EEE3] shadow-lg sm:px-12 sm:py-20">
                <img
                  src="/img/banner1.png"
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
                      className="inline-flex items-center gap-2 rounded-full bg-[#E6A23C] px-7 py-3 font-sans text-sm font-bold text-[#0F2A24] shadow-sm transition hover:bg-[#F2EEE3]"
                    >
                      <span>Pesan Sekarang</span>
                    </a>

                    <Link
                      href="/menu"
                      className="inline-flex items-center justify-center rounded-full border border-[#F2EEE3]/40 bg-transparent px-7 py-3 font-sans text-sm font-semibold text-[#F2EEE3] transition hover:border-[#E6A23C] hover:bg-[#E6A23C]/15"
                    >
                      Lihat Menu
                    </Link>
                  </div>
                </div>
              </div>
            </ScrollReveal>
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