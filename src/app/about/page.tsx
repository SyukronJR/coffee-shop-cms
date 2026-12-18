// src/app/about/page.tsx
import { Suspense } from "react";
import PublicHeader from "@/components/public/PublicHeader";
import PublicFooter from "@/components/public/PublicFooter";
import { getActiveSocials, getPublicCompanyProfile } from "@/lib/public-data";

async function AboutDynamicContent() {
  const [profile, socials] = await Promise.all([
    getPublicCompanyProfile(),
    getActiveSocials(),
  ]);

  return (
    <>
      <main className="mx-auto w-full max-w-5xl flex-1 space-y-8 px-5 py-12 sm:px-8">
        <div className="border-b border-[#E5DFD3] pb-6">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#5B7064]">
            Tentang Kami
          </p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-[#1F3B2D]">
            Cerita di Balik Kopi Lembur
          </h1>
        </div>

        <section className="rounded-xl border border-[#E5DFD3] bg-white p-6">
          <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-[#5B7064]">
            Sejarah Singkat
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#2A3D33]">
            {profile?.historyText ||
              "Kopi Lembur hadir sebagai ruang seduh hangat untuk menemani aktivitas malam, diskusi, dan kerja kreatif."}
          </p>
          {profile?.ownerQuote && (
            <blockquote className="mt-5 border-l-2 border-[#1F3B2D] pl-4 text-sm italic text-[#4A5E53]">
              “{profile.ownerQuote}”
              {profile.ownerName && (
                <footer className="mt-1 not-italic text-xs font-semibold text-[#1F3B2D]">
                  — {profile.ownerName}
                </footer>
              )}
            </blockquote>
          )}
        </section>

        <div className="grid gap-6 md:grid-cols-2">
          <section className="rounded-xl border border-[#E5DFD3] bg-white p-6">
            <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-[#5B7064]">
              Visi
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#2A3D33]">
              {profile?.visionText ||
                "Menjadi ruang singgah kopi yang hangat dan konsisten."}
            </p>
          </section>

          <section className="rounded-xl border border-[#E5DFD3] bg-white p-6">
            <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-[#5B7064]">
              Misi
            </h2>
            {profile && profile.missionList.length > 0 ? (
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#2A3D33]">
                {profile.missionList.map((mission, idx) => (
                  <li key={idx}>{mission}</li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 text-sm text-[#5E7066]">
                Misi belum ditambahkan.
              </p>
            )}
          </section>
        </div>
      </main>
      <PublicFooter profile={profile} socials={socials} />
    </>
  );
}

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F8F0E1]/45 text-[#1A2E24]">
      <PublicHeader />
      <Suspense
        fallback={
          <main className="mx-auto flex w-full max-w-5xl flex-1 items-center justify-center px-5 py-12 text-sm text-[#5B7064] sm:px-8">
            Memuat profil Kopi Lembur...
          </main>
        }
      >
        <AboutDynamicContent />
      </Suspense>
    </div>
  );
}