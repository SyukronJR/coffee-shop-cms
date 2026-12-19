// src/app/menu/page.tsx
import { Suspense } from "react";
import PublicHeader from "@/components/public/PublicHeader";
import PublicFooter from "@/components/public/PublicFooter";
import MenuCatalogClient from "@/components/public/MenuCatalogClient";
import ScrollReveal from "@/components/public/ScrollReveal";
import {
  getActiveSocials,
  getPublicCompanyProfile,
  getPublicMenus,
} from "@/lib/public-data";

async function MenuDynamicSection({
  searchParams,
}: {
  searchParams: Promise<{ search?: string }>;
}) {
  const resolvedParams = await searchParams;
  const initialSearch = resolvedParams?.search ?? "";

  const [menus, profile, socials] = await Promise.all([
    getPublicMenus(),
    getPublicCompanyProfile(),
    getActiveSocials(),
  ]);

  return (
    <>
      <main className="bg-coffee-pattern-cream w-full flex-1 bg-[#F6F1E7] pt-28 pb-24 text-[#0F2A24] sm:pt-32 md:pb-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          {/* Banner Header Editorial */}
          <ScrollReveal immediate yOffset={18}>
            <div className="relative overflow-hidden rounded-3xl bg-[#0F2A24] px-6 py-9 text-[#F2EEE3] shadow-lg sm:px-10 sm:py-11">
              <div
                className="pointer-events-none absolute -right-14 -top-14 h-52 w-52 rounded-full bg-[#E6A23C]/15 blur-2xl"
                aria-hidden="true"
              />
              <div className="relative z-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
                <div className="max-w-xl">
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#D8B67A]/35 bg-[#173B32] px-3.5 py-1 font-sans text-xs font-semibold uppercase tracking-wider text-[#E6A23C]">
                    Daftar Menu
                  </span>
                  <h1 className="mt-3.5 font-serif text-3xl font-bold tracking-tight sm:text-5xl">
                    Menu Kopi Lembur
                  </h1>
                  <p className="mt-2.5 font-sans text-sm leading-relaxed text-[#DCE6E0] sm:text-base">
                    Pilih kategori minuman yang sesuai dengan suasana seduh Anda.
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-2.5 rounded-2xl border border-white/10 bg-[#173B32]/90 px-4 py-3 text-xs text-[#DCE6E0]">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#E6A23C]" />
                  <span>
                    <strong className="font-bold text-[#F2EEE3]">
                      {menus.length}
                    </strong>{" "}
                    menu tersedia
                  </span>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Garis Putus-putus & Catatan */}
          <div className="my-8 border-t border-dashed border-[#183629]/25 pt-4">
            <p className="flex items-center gap-2.5 font-sans text-xs font-medium text-[#2D4035]">
              <svg
                className="h-4 w-4 shrink-0 fill-[#183629]"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M12 2C7.58 2 4 6.48 4 12s3.58 10 8 10 8-4.48 8-10S16.42 2 12 2zm-.5 17.9C9.3 17.4 10 14 12 12s2.7-5.4.5-7.9C15.9 4.5 18 7.9 18 12s-2.1 7.5-6.5 7.9z" />
              </svg>
              <span>
                Bisa request gula aren asli, less sugar, atau extra shot espresso.
              </span>
            </p>
          </div>

          {/* Katalog Menu */}
          <ScrollReveal immediate delayMs={60} yOffset={12}>
            <MenuCatalogClient
              initialMenus={menus}
              initialSearch={initialSearch}
            />
          </ScrollReveal>
        </div>
      </main>
      <PublicFooter profile={profile} socials={socials} />
    </>
  );
}

export default function MenuPage({
  searchParams,
}: {
  searchParams: Promise<{ search?: string }>;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-[#F6F1E7] text-[#1A2E24]">
      <PublicHeader />
      <Suspense
        fallback={
          <main className="mx-auto flex w-full max-w-6xl flex-1 items-center justify-center bg-[#F6F1E7] px-5 pt-28 pb-12 text-sm text-[#5B7064] sm:px-8 sm:pt-32">
            Memuat daftar menu...
          </main>
        }
      >
        <MenuDynamicSection searchParams={searchParams} />
      </Suspense>
    </div>
  );
}