// src/app/menu/page.tsx
import PublicHeader from "@/components/public/PublicHeader";
import PublicFooter from "@/components/public/PublicFooter";
import MenuCatalogClient from "@/components/public/MenuCatalogClient";

import {
  getActiveSocials,
  getPublicCompanyProfile,
  getPublicMenus,
} from "@/lib/public-data";

export default async function MenuPage({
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
    <div className="flex min-h-screen flex-col bg-[#F8F0E1]/45 text-[#1A2E24]">
      <PublicHeader />
      <main className="mx-auto w-full max-w-6xl flex-1 px-5 pt-28 pb-12 sm:px-8 sm:pt-32">
        <div className="mb-8 space-y-1.5">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#5B7064]">
            Daftar Menu
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-[#1F3B2D]">
            Menu Kopi Lembur
          </h1>
          <p className="text-sm text-[#5E7066]">
            Pilih kategori minuman yang sesuai dengan suasana seduh Anda.
          </p>
        </div>

        <MenuCatalogClient initialMenus={menus} initialSearch={initialSearch} />
      </main>
      <PublicFooter profile={profile} socials={socials} />
    </div>
  );
}
