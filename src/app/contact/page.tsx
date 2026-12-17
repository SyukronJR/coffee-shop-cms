// src/app/contact/page.tsx
import { Suspense } from "react";
import PublicHeader from "@/components/public/PublicHeader";
import PublicFooter from "@/components/public/PublicFooter";
import { getActiveSocials, getPublicCompanyProfile } from "@/lib/public-data";

async function ContactDynamicContent() {
  const [profile, socials] = await Promise.all([
    getPublicCompanyProfile(),
    getActiveSocials(),
  ]);

  return (
    <>
      <main className="mx-auto w-full max-w-5xl flex-1 space-y-8 px-5 pt-28 pb-12 sm:px-8 sm:pt-32">
        <div className="border-b border-[#E5DFD3] pb-6">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#5B7064]">
            Lokasi & Kontak
          </p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-[#1F3B2D]">
            Kunjungi Kopi Lembur
          </h1>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <section className="space-y-4 rounded-xl border border-[#E5DFD3] bg-white p-6">
            <div>
              <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-[#5B7064]">
                Alamat
              </h2>
              <p className="mt-1.5 text-sm font-medium text-[#1A2E24]">
                {profile?.address || "Pamulang & Tangerang Selatan, Banten"}
              </p>
            </div>

            <div>
              <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-[#5B7064]">
                Jam Operasional
              </h2>
              <p className="mt-1.5 text-sm font-medium text-[#1A2E24]">
                {profile?.operationalHours || "Setiap hari: 10.00 - 23.00 WIB"}
              </p>
            </div>

            {profile?.googleMapsDirectUrl && (
              <div className="pt-2">
                <a
                  href={profile.googleMapsDirectUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block rounded-lg bg-[#1F3B2D] px-4 py-2 text-xs font-semibold text-[#F8F0E1] hover:bg-[#162C21]"
                >
                  Buka di Google Maps ↗
                </a>
              </div>
            )}
          </section>

          <section className="space-y-3 rounded-xl border border-[#E5DFD3] bg-white p-6">
            <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-[#5B7064]">
              Media Sosial Aktif
            </h2>
            {socials.length === 0 ? (
              <p className="text-sm text-[#5E7066]">
                Belum ada media sosial aktif.
              </p>
            ) : (
              <div className="divide-y divide-[#EFEAE0]">
                {socials.map((soc) => (
                  <a
                    key={soc.id}
                    href={soc.url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between py-3 text-sm transition hover:text-[#1F3B2D]"
                  >
                    <div>
                      <p className="font-semibold text-[#1A2E24]">
                        {soc.platformName}
                      </p>
                      <p className="text-xs text-[#5E7066]">
                        {soc.handleLabel}
                      </p>
                    </div>
                    <span className="text-xs font-semibold text-[#1F3B2D]">
                      Kunjungi ↗
                    </span>
                  </a>
                ))}
              </div>
            )}
          </section>
        </div>

        {profile?.googleMapsEmbedUrl && (
          <section className="overflow-hidden rounded-xl border border-[#E5DFD3] bg-white">
            <iframe
              src={profile.googleMapsEmbedUrl}
              title="Peta Lokasi Kopi Lembur"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-80 w-full border-0"
            />
          </section>
        )}
      </main>
      <PublicFooter profile={profile} socials={socials} />
    </>
  );
}

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F8F0E1]/45 text-[#1A2E24]">
      <PublicHeader />
      <Suspense
        fallback={
          <main className="mx-auto flex w-full max-w-5xl flex-1 items-center justify-center px-5 pt-28 pb-12 text-sm text-[#5E7066]">
            Memuat kontak Kopi Lembur...
          </main>
        }
      >
        <ContactDynamicContent />
      </Suspense>
    </div>
  );
}
