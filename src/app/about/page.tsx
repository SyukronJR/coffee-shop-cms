// src/app/about/page.tsx
import { Suspense } from "react";
import { connection } from "next/server";
import PublicHeader from "@/components/public/PublicHeader";
import PublicFooter from "@/components/public/PublicFooter";
import ScrollReveal from "@/components/public/ScrollReveal";
import OwnerPortrait from "@/components/public/OwnerPortrait";
import {
  getActiveSocials,
  getPublicCompanyProfile,
} from "@/lib/public-data";

const HERO_BAR_PHOTO = "/img/foto1.jpg";
const OWNER_PHOTO = "/img/owner-israr.jpg";

const MISSIONS = [
  {
    no: "01",
    title: "Melestarikan Rasa Lokal",
    desc: "Menyajikan berbagai jenis biji kopi khas Jawa Barat dengan cita rasa otentik yang mencerminkan kekayaan alam dan budaya daerah.",
  },
  {
    no: "02",
    title: "Mendekatkan Kopi ke Semua Orang",
    desc: "Menciptakan suasana kafe yang ramah, hangat, dan inklusif agar siapa pun—dari penikmat kopi pemula hingga pecinta kopi sejati—bisa merasa nyaman dan terhubung.",
  },
  {
    no: "03",
    title: "Membawa Cerita di Setiap Seduhan",
    desc: "Menyampaikan kisah petani, proses panen, dan asal-usul setiap biji kopi agar pelanggan merasakan lebih dari sekadar rasa—tapi juga makna.",
  },
  {
    no: "04",
    title: "Menjadi Ikon Kopi Lokal yang Mudah Dikenang",
    desc: "Mengembangkan brand yang khas dan mudah diingat melalui identitas visual, pelayanan, dan pengalaman pelanggan yang konsisten dan berkesan.",
  },
  {
    no: "05",
    title: "Berkolaborasi dan Berkembang Bersama Komunitas",
    desc: "Mendukung petani kopi lokal, UMKM, dan komunitas kreatif di Jawa Barat agar tumbuh bersama dalam ekosistem kopi yang sehat dan berkelanjutan.",
  },
] as const;

const STORY_PARAGRAPHS = [
  "Kopi Lembur lahir dari tempat yang sederhana—sebuah garasi rumah, diseduh hanya untuk keluarga dan orang-orang terdekat. Tapi siapa sangka, dari seduhan pertama itu, aroma dan cita rasanya mulai dikenal lebih luas.",
  "Alhamdulillah, sejak Sabtu, 3 Mei 2025, Kopi Lembur resmi menjadi salah satu unit usaha dari Warung Nasi Tutug Oncom. Kini, tak hanya jadi pelengkap makanan khas Sunda, tapi juga menjadi menu kopi andalan yang dinanti-nanti oleh banyak penikmat.",
  "Dari Manual Brew (V60/Japanese), Kopi Tubruk Lembur, Kopi Hitam Lembur, hingga Kopi Susu Lembur—setiap cangkir membawa karakter unik dan rasa khas dari biji kopi terbaik yang tumbuh di tanah Jawa Barat.",
  "Kini, Kopi Lembur menjadi ikon rasa Sunda. Biji kopinya berasal dari berbagai daerah di Jawa Barat—seperti Garut, Ciwidey, Pangalengan, hingga Tasikmalaya—yang masing-masing menyumbang keunikan rasa dan aroma tersendiri. Cita rasa lokal inilah yang menjadikan Kopi Lembur istimewa dan penuh cerita.",
] as const;

async function AboutPageContent() {
  await connection();

  const [profile, socials] = await Promise.all([
    getPublicCompanyProfile(),
    getActiveSocials(),
  ]);

  const visionText =
    profile?.visionText?.trim() ||
    "Menghadirkan cita rasa asli kampung halaman dari Jawa Barat ke setiap cangkir kopi, dan menjadi simbol kehangatan, kebersamaan, serta kebanggaan lokal yang dikenal dan dicintai oleh semua kalangan.";

  const ownerQuote =
    profile?.ownerQuote?.trim() ||
    "Bagi kami, secangkir kopi selalu membawa cerita dari petani di tanah Sunda hingga ruang obrolan yang bikin betah pulang.";

  const ownerName = profile?.ownerName?.trim() || "Israr Munggaran";
  const ownerImageSrc = profile?.ownerImageUrl?.trim() || OWNER_PHOTO;

  return (
    <>
      <main className="bg-coffee-pattern-cream w-full flex-1 bg-[#F6F1E7] pt-28 pb-24 sm:pt-32 md:pb-12">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          {/* 1. HERO */}
          <ScrollReveal immediate yOffset={14}>
            <div className="relative overflow-hidden rounded-3xl bg-[#0F2A24] px-6 py-8 text-[#F2EEE3] shadow-lg sm:px-10 sm:py-10">
              <div
                className="pointer-events-none absolute -right-14 -top-14 h-52 w-52 rounded-full bg-[#E6A23C]/15 blur-2xl"
                aria-hidden="true"
              />
              <div className="relative z-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
                <div className="max-w-2xl">
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#D8B67A]/35 bg-[#173B32] px-3.5 py-1 font-sans text-xs font-semibold uppercase tracking-wider text-[#E6A23C]">
                    Tentang Kami
                  </span>
                  <h1 className="mt-3.5 font-serif text-3xl font-bold tracking-tight sm:text-5xl">
                    Cerita di Balik Kopi Lembur
                  </h1>
                  <p className="mt-2.5 font-sans text-sm leading-relaxed text-[#DCE6E0] sm:text-base">
                    Akar rasa dari Jawa Barat, diseduh hangat untuk ruang pulang
                    dan kebersamaan.
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* 2. VISI & MISI */}
          <ScrollReveal immediate delayMs={60} yOffset={16}>
            <section className="grid grid-cols-1 gap-8 border-b border-[#0F2A24]/15 py-16 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
                <p className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-[#5B7064]">
                  Visi &amp; Misi
                </p>
                <h2 className="mt-2 font-serif text-3xl font-bold leading-tight text-[#0F2A24] sm:text-4xl">
                  Arah Langkah Kami
                </h2>
                <p className="mt-4 rounded-2xl text-justify border border-[#0F2A24]/15 bg-[#F2EEE3] p-5 font-serif text-base leading-relaxed text-[#0F2A24] shadow-sm">
                  <span className="mb-2 block font-sans text-[11px] font-black uppercase tracking-[0.18em] text-[#E6A23C]">
                    Visi Kopi Lembur
                  </span>
                  &ldquo;{visionText}&rdquo;
                </p>
              </div>

              <ol className="-mx-2 divide-y divide-[#0F2A24]/15 border-t border-b border-[#0F2A24]/15 sm:mx-0 lg:col-span-8">
                {MISSIONS.map((m) => (
                  <li
                    key={m.no}
                    className="grid grid-cols-[2.5rem_1fr] items-baseline gap-6 px-3 py-5 sm:grid-cols-[4.75rem_1fr] sm:gap-7 sm:px-4"
                  >
                    <span className="pl-5 font-serif text-xl font-bold text-[#E6A23C] sm:pl-4">
                      {m.no}
                    </span>
                    <div className="min-w-0 pr-2 sm:pr-3">
                      <h3 className="font-serif text-xl font-bold text-[#0F2A24]">
                        {m.title}
                      </h3>
                      <p className="mt-1.5 text-justify font-sans text-xs leading-relaxed text-[#283B30] sm:text-sm">
                        {m.desc}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>
          </ScrollReveal>
        </div>

        {/* 3. FILOSOFI NAMA */}
        <ScrollReveal yOffset={16}>
          <section className="relative bg-[#0F2A24] text-[#F6F1E7]">
            <div className="mx-auto max-w-6xl space-y-8 px-5 pt-14 pb-10 sm:px-8 sm:pt-16 sm:pb-14">
              <div className="mx-auto max-w-2xl text-center">
                <p className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-[#E6A23C]">
                  Filosofi Nama
                </p>
                <h2 className="mt-2 font-serif text-3xl font-bold leading-tight text-[#F6F1E7] sm:text-4xl">
                  Kopi Lembur
                </h2>
                <p className="mt-2 font-serif italic text-base text-[#DCE6E0]/85">
                  Akar kampung, kehangatan yang pulang.
                </p>
                <p className="mt-3.5 font-sans text-xs leading-relaxed text-[#DCE6E0] sm:text-sm">
                  &ldquo;KOPI LEMBUR&rdquo; merangkum kehangatan, kebersamaan,
                  dan kenangan kampung halaman. Dalam bahasa Sunda,{" "}
                  <em className="text-[#E6A23C]">lembur</em> berarti
                  kampung—tempat akar kehidupan bermula dan nilai tradisi
                  dijunjung tinggi.
                </p>
              </div>

              <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
                <div className="h-50 rounded-3xl border border-[#F6F1E7]/15 bg-[#F2EEE3] p-5 text-[#0F2A24] shadow-md lg:col-span-4">
                  <span className="font-sans text-xs font-black tracking-[0.18em] text-[#E6A23C]">
                    KOPI
                  </span>
                  <p className="mt-2 font-sans text-xs leading-relaxed text-[#283B30] sm:text-sm">
                    Melambangkan kehangatan, rasa, dan momen kebersamaan.
                    Secangkir kopi tidak hanya minuman, tetapi sarana menyambung
                    cerita dan memori.
                  </p>
                </div>

                <div className="flex justify-center lg:col-span-4">
                  <img
                    src="/img/about.png"
                    alt="Suasana seduh Kopi Lembur"
                    className="h-64 w-full max-w-[300px] rounded-2xl object-cover object-center sm:h-72"
                  />
                </div>

                <div className="h-50 rounded-3xl border border-[#F6F1E7]/15 bg-[#F2EEE3] p-5 text-[#0F2A24] shadow-md lg:col-span-4">
                  <span className="font-sans text-xs font-black tracking-[0.18em] text-[#0F2A24]">
                    LEMBUR
                  </span>
                  <p className="mt-2 font-sans text-xs leading-relaxed text-[#283B30] sm:text-sm">
                    Simbol tempat pulang—ruang batin yang menyimpan kedamaian,
                    ketulusan, dan nilai-nilai lokal yang otentik.
                  </p>
                </div>
              </div>
            </div>

            <div
              className="pointer-events-none w-full overflow-hidden leading-none"
              aria-hidden="true"
            >
              <svg
                viewBox="0 0 1440 90"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="block h-10 w-full sm:h-16"
                preserveAspectRatio="none"
              >
                <path
                  d="M0 44C240 0 540 4 720 44C900 84 1200 88 1440 32V90H0V44Z"
                  className="fill-[#F6F1E7]"
                />
              </svg>
            </div>
          </section>
        </ScrollReveal>

        {/* KESAN PESAN SINGKAT */}
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <ScrollReveal yOffset={18}>
            <section className="grid grid-cols-1 items-center gap-10 py-16 lg:grid-cols-12">
              <div className="space-y-5 lg:col-span-7">
                <p className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-[#E6A23C]">
                  Kesan Pesan Singkat
                </p>
                <blockquote className="font-serif text-sm font-medium leading-relaxed text-[#0F2A24] sm:text-lg">
                  &ldquo;{ownerQuote}&rdquo;
                </blockquote>
                <div className="flex flex-wrap items-baseline gap-3 pt-1">
                  <span className="font-serif text-lg font-bold text-[#0F2A24]">
                    {ownerName}
                  </span>
                  <span className="font-sans text-xs uppercase tracking-widest text-[#5B7064]">
                    Pendiri Kopi Lembur
                  </span>
                </div>
              </div>

              <div className="flex justify-center lg:col-span-5 lg:justify-end">
                <div className="relative mx-auto w-full max-w-[272px] sm:max-w-[288px] lg:mx-0 lg:mr-12">
                  <div
                    className="absolute -inset-2 rounded-[2rem] border border-[#0F2A24]/15 bg-[#CFD8C8]/50"
                    aria-hidden="true"
                  />
                  <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[1.75rem] bg-[#0F2A24] shadow-lg">
                    <OwnerPortrait
                      src={ownerImageSrc}
                      fallbackSrc={HERO_BAR_PHOTO}
                      alt={`${ownerName} — Pendiri Kopi Lembur`}
                    />
                  </div>
                </div>
              </div>
            </section>
          </ScrollReveal>
        </div>

        {/* Garis Putus-putus & Catatan Kaki */}
        <div className="mt-14 border-t border-dashed border-[#183629]/30 pt-5">
          <p className="flex items-center gap-2.5 font-sans text-xs font-medium text-[#2D4035]">
          </p>
        </div>

        {/* 4. SEJARAH & PERJALANAN */}
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <ScrollReveal yOffset={18}>
            <section className="grid grid-cols-1 items-start gap-10 py-16 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <figure className="-rotate-1 bg-[#F2EEE3] p-3 pb-5 shadow-[0_18px_40px_rgba(15,42,36,0.12)] ring-1 ring-[#0F2A24]/10 transition duration-500 hover:rotate-0">
                  <div className="aspect-[4/5] h-95 w-full overflow-hidden bg-[#0F2A24]">
                    <img
                      src={HERO_BAR_PHOTO}
                      alt="Suasana bar Kopi Lembur Coffee & Eatery"
                      className="h-full w-full object-cover object-center"
                    />
                  </div>
                  <figcaption className="mt-3 flex items-baseline justify-between px-1">
                    <span className="font-serif italic text-sm text-[#0F2A24]" />
                    <span className="font-sans text-[11px] font-bold tracking-wider text-[#5B7064]">
                      03.05.2025
                    </span>
                  </figcaption>
                </figure>
              </div>

              <div className="space-y-5 lg:col-span-7">
                <p className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-[#5B7064]">
                  Sejarah &amp; Perjalanan
                </p>
                <h2 className="font-serif text-3xl font-bold leading-tight text-[#0F2A24]">
                  Unit Usaha Warung Nasi Tutug Oncom
                </h2>

                <div className="space-y-4 text-justify">
                  {STORY_PARAGRAPHS.map((text, idx) => (
                    <p
                      key={idx}
                      className="font-sans text-sm leading-relaxed text-[#183629] sm:text-base"
                    >
                      {text}
                    </p>
                  ))}
                </div>
              </div>
            </section>
          </ScrollReveal>
        </div>
      </main>

      <PublicFooter profile={profile} socials={socials} />
    </>
  );
}

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F6F1E7] text-[#0F2A24]">
      <PublicHeader />

      <Suspense
        fallback={
          <main className="bg-coffee-pattern-cream w-full flex-1 bg-[#F6F1E7] pt-28 pb-24 sm:pt-32 md:pb-12">
            <div className="mx-auto max-w-6xl px-5 sm:px-8">
              <div className="rounded-3xl border border-[#0F2A24]/15 bg-[#F2EEE3] p-8 text-center text-sm text-[#5B7064]">
                Memuat cerita Kopi Lembur...
              </div>
            </div>
          </main>
        }
      >
        <AboutPageContent />
      </Suspense>
    </div>
  );
}