// src/app/contact/page.tsx
import { Suspense } from "react";
import { connection } from "next/server";
import PublicHeader from "@/components/public/PublicHeader";
import PublicFooter from "@/components/public/PublicFooter";
import ScrollReveal from "@/components/public/ScrollReveal";
import {
  getActiveSocials,
  getPublicCompanyProfile,
} from "@/lib/public-data";

const MAP_QUERY =
  "KOPI LEMBUR PAMULANG, Jl. Pamulang Permai 1 No.21, Tangerang Selatan";
const DEFAULT_PHONE = "6282213185529";

function resolveEmbedMapUrl(
  rawUrl: string | undefined,
  fallbackAddress: string,
) {
  const trimmed = rawUrl?.trim() || "";
  if (trimmed) {
    try {
      const parsed = new URL(trimmed);
      const isGoogleMaps =
        parsed.hostname === "www.google.com" ||
        parsed.hostname === "google.com" ||
        parsed.hostname === "maps.google.com";
      const isEmbed =
        parsed.pathname.startsWith("/maps/embed") ||
        parsed.searchParams.get("output") === "embed";
      if (isGoogleMaps && isEmbed) {
        return parsed.toString();
      }
    } catch {
      // Fallback ke query alamat jika URL bukan embed valid (mis. maps.app.goo.gl)
    }
  }
  const q = fallbackAddress || MAP_QUERY;
  return `https://www.google.com/maps?q=${encodeURIComponent(q)}&hl=id&z=17&output=embed`;
}

function resolveDirectMapUrl(
  rawUrl: string | undefined,
  fallbackAddress: string,
) {
  const trimmed = rawUrl?.trim() || "";
  if (trimmed) {
    try {
      const parsed = new URL(trimmed);
      if (parsed.protocol === "https:" || parsed.protocol === "http:") {
        return parsed.toString();
      }
    } catch {
      // Fallback ke search query
    }
  }
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    fallbackAddress || MAP_QUERY,
  )}`;
}

function SocialIcon({ name, url }: { name: string; url: string }) {
  const key = `${name} ${url}`.toLowerCase();

  if (key.includes("instagram")) {
    return (
      <svg
        className="h-5 w-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    );
  }

  if (key.includes("tiktok")) {
    return (
      <svg
        className="h-5 w-5"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.298 0 .593.044.876.13V9.4a6.33 6.33 0 0 0-.876-.061A6.34 6.34 0 0 0 3.1 15.68a6.34 6.34 0 0 0 10.82 4.48 6.27 6.27 0 0 0 1.86-4.49V8.81a8.26 8.26 0 0 0 4.81 1.54V6.9a4.8 4.8 0 0 1-1-.21Z" />
      </svg>
    );
  }

  if (key.includes("whatsapp") || key.includes("wa.me")) {
    return (
      <svg
        className="h-5 w-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      </svg>
    );
  }

  if (key.includes("facebook")) {
    return (
      <svg
        className="h-5 w-5"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    );
  }

  if (key.includes("youtube")) {
    return (
      <svg
        className="h-5 w-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
        <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
      </svg>
    );
  }

  return (
    <svg
      className="h-5 w-5"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" />
      <line x1="2" y1="12" x2="22" y2="12" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  );
}

async function ContactPageContent() {
  await connection();

  const [profile, socials] = await Promise.all([
    getPublicCompanyProfile(),
    getActiveSocials(),
  ]);

  const address =
    profile?.address?.trim() ||
    "Jl. Pamulang Permai 1 No.21, Pamulang Bar., Kec. Pamulang, Kota Tangerang Selatan, Banten 15417";
  const hours =
    profile?.operationalHours?.trim() || "Buka · Tutup pukul 21.00 WIB";
  const waDigits =
    (profile?.phoneNumber || DEFAULT_PHONE).replace(/[^\d]/g, "") ||
    DEFAULT_PHONE;

  const embedSrc = resolveEmbedMapUrl(profile?.googleMapsEmbedUrl, address);
  const externalMapUrl = resolveDirectMapUrl(
    profile?.googleMapsDirectUrl,
    address,
  );

  const socialItems =
    socials.length > 0
      ? socials.map((s) => ({
          id: String(s.id),
          name: s.platformName,
          handle: s.handleLabel,
          url: s.url,
        }))
      : [
          {
            id: "ig",
            name: "Instagram",
            handle: "@kopilembur",
            url: "https://instagram.com",
          },
          {
            id: "tt",
            name: "TikTok",
            handle: "@kopilembur",
            url: "https://tiktok.com",
          },
          {
            id: "wa",
            name: "WhatsApp",
            handle: "Chat Kopi Lembur",
            url: `https://wa.me/${waDigits}`,
          },
        ];

  return (
    <>
      <main className="bg-coffee-pattern-cream w-full flex-1 bg-[#F6F1E7] pt-28 pb-24 sm:pt-32 md:pb-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          {/* Banner Header Editorial */}
          <ScrollReveal immediate yOffset={16}>
            <div className="relative overflow-hidden rounded-3xl bg-[#0F2A24] px-6 py-9 text-[#F2EEE3] shadow-lg sm:px-10 sm:py-11">
              <div
                className="pointer-events-none absolute -right-14 -top-14 h-52 w-52 rounded-full bg-[#E6A23C]/15 blur-2xl"
                aria-hidden="true"
              />
              <div className="relative z-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
                <div className="max-w-xl">
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#D8B67A]/35 bg-[#173B32] px-3.5 py-1 font-sans text-xs font-semibold uppercase tracking-wider text-[#E6A23C]">
                    Lokasi &amp; Kontak
                  </span>
                  <h1 className="mt-3.5 font-serif text-3xl font-bold tracking-tight sm:text-5xl">
                    Kunjungi Kopi Lembur
                  </h1>
                  <p className="mt-2.5 font-sans text-sm leading-relaxed text-[#DCE6E0] sm:text-base">
                    Mampir untuk ngopi sore, nugas, atau kirim pesan langsung ke
                    tim kami.
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Grid Alamat & Media Sosial */}
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            <ScrollReveal immediate delayMs={60} yOffset={16} className="h-full">
              <section className="flex h-full flex-col justify-between rounded-3xl border border-[#0F2A24]/15 bg-[#F2EEE3] p-6 shadow-sm sm:p-8">
                <div className="space-y-6">
                  <div>
                    <p className="font-sans text-xs font-bold uppercase tracking-[0.16em] text-[#5B7064]">
                      Alamat
                    </p>
                    <p className="mt-2 font-serif text-xl font-bold text-[#0F2A24]">
                      {address}
                    </p>
                  </div>

                  <div className="border-t border-dashed border-[#0F2A24]/20 pt-5">
                    <p className="font-sans text-xs font-bold uppercase tracking-[0.16em] text-[#5B7064]">
                      Jam Operasional
                    </p>
                    <p className="mt-2 font-sans text-sm font-semibold text-[#183629] sm:text-base">
                      {hours}
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-3 border-t border-[#0F2A24]/10 pt-5">
                  <a
                    href={`https://wa.me/${waDigits}?text=${encodeURIComponent(
                      "Halo Kopi Lembur Pamulang, saya ingin bertanya lokasi kedai.",
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#0F2A24] px-4 py-2 font-sans text-xs font-bold text-[#F6F1E7] transition hover:bg-[#173B32]"
                  >
                    Chat WhatsApp
                  </a>
                </div>
              </section>
            </ScrollReveal>

            <ScrollReveal immediate delayMs={120} yOffset={16} className="h-full">
              <section className="flex h-full flex-col rounded-3xl border border-[#0F2A24]/15 bg-[#F2EEE3] p-6 shadow-sm sm:p-8">
                <p className="font-sans text-xs font-bold uppercase tracking-[0.16em] text-[#5B7064]">
                  Media Sosial Aktif
                </p>

                <div className="mt-5 divide-y divide-[#0F2A24]/10">
                  {socialItems.map((item) => (
                    <a
                      key={item.id}
                      href={item.url}
                      target="_blank"
                      rel="noreferrer"
                      className="group flex items-center justify-between gap-3 py-4 transition first:pt-0 last:pb-0"
                    >
                      <div className="flex items-center gap-3.5">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#0F2A24] text-[#F6F1E7] shadow-sm transition group-hover:bg-[#E6A23C] group-hover:text-[#0F2A24]">
                          <SocialIcon name={item.name} url={item.url} />
                        </span>
                        <div>
                          <p className="font-serif text-lg font-bold text-[#0F2A24] group-hover:text-[#173B32]">
                            {item.name}
                          </p>
                          <p className="font-sans text-xs text-[#5E7066] sm:text-sm">
                            {item.handle || "Kopi Lembur Official"}
                          </p>
                        </div>
                      </div>
                      <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#0F2A24]/8 px-3 py-1 font-sans text-xs font-bold text-[#0F2A24] transition group-hover:bg-[#E6A23C]">
                        Kunjungi ↗
                      </span>
                    </a>
                  ))}
                </div>
              </section>
            </ScrollReveal>
          </div>

          {/* Peta Lokasi (Google Maps) */}
          <ScrollReveal delayMs={90} yOffset={20} className="mt-8">
            <section className="overflow-hidden rounded-3xl border border-[#0F2A24]/15 bg-[#F2EEE3] shadow-sm">
              <div className="flex flex-col justify-between gap-3 border-b border-[#0F2A24]/10 px-6 py-4 sm:flex-row sm:items-center sm:px-8">
                <div>
                  <p className="font-sans text-xs font-bold uppercase tracking-[0.16em] text-[#5B7064]">
                    Peta Lokasi
                  </p>
                  <h2 className="font-serif text-xl font-bold text-[#0F2A24]">
                    {address}
                  </h2>
                </div>
                <a
                  href={externalMapUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-sans text-xs font-bold text-[#0F2A24] underline decoration-[#E6A23C] decoration-2 underline-offset-4 hover:text-[#173B32]"
                >
                  Lihat ukuran penuh di Google Maps ↗
                </a>
              </div>

              <div className="relative h-[340px] w-full bg-[#E5DEC9] sm:h-[420px]">
                <iframe
                  title="Lokasi Kopi Lembur Pamulang di Google Maps"
                  src={embedSrc}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0"
                  allowFullScreen
                />
              </div>
            </section>
          </ScrollReveal>
        </div>
      </main>

      <PublicFooter profile={profile} socials={socials} />
    </>
  );
}

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F6F1E7] text-[#0F2A24]">
      <PublicHeader />

      <Suspense
        fallback={
          <main className="bg-coffee-pattern-cream w-full flex-1 bg-[#F6F1E7] pt-28 pb-24 sm:pt-32 md:pb-16">
            <div className="mx-auto max-w-6xl px-5 sm:px-8">
              <div className="rounded-3xl border border-[#0F2A24]/15 bg-[#F2EEE3] p-8 text-center text-sm text-[#5B7064]">
                Memuat lokasi dan kontak...
              </div>
            </div>
          </main>
        }
      >
        <ContactPageContent />
      </Suspense>
    </div>
  );
}