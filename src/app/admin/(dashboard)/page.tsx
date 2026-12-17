// src/app/admin/(dashboard)/page.tsx
import Link from "next/link";
import { db } from "@/lib/db";
import { getAdminSession } from "@/lib/auth";

export default async function AdminDashboardPage() {
  const session = await getAdminSession();

  const [menusRes, profileRes, socialsRes] = await Promise.all([
    db.query<{ total: string; best_seller: string }>(
      `SELECT
         COUNT(*)::text AS total,
         COUNT(*) FILTER (WHERE is_best_seller = TRUE)::text AS best_seller
       FROM menus`,
    ),
    db.query<{ count: string }>(
      "SELECT COUNT(*)::text AS count FROM company_profiles",
    ),
    db.query<{ total: string; active: string }>(
      `SELECT
         COUNT(*)::text AS total,
         COUNT(*) FILTER (WHERE is_active = TRUE)::text AS active
       FROM social_medias`,
    ),
  ]);

  const totalMenus = Number(menusRes.rows[0]?.total ?? "0");
  const bestSellerMenus = Number(menusRes.rows[0]?.best_seller ?? "0");
  const hasProfile = Number(profileRes.rows[0]?.count ?? "0") > 0;
  const totalSocials = Number(socialsRes.rows[0]?.total ?? "0");
  const activeSocials = Number(socialsRes.rows[0]?.active ?? "0");

  return (
    <div className="space-y-8">
      {/* Page Title */}
      <div className="flex flex-col justify-between gap-4 border-b border-[#E5DFD3] pb-6 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#5B7064]">
            Ringkasan
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-[#1A2E24] sm:text-3xl">
            Halo, {session?.name}
          </h1>
          <p className="mt-1 text-sm text-[#5E7066]">
            Kelola katalog menu, profil kedai, dan media sosial Kopi Lembur.
          </p>
        </div>

        <Link
          href="/admin/menus"
          className="inline-flex w-fit items-center justify-center rounded-lg bg-[#1F3B2D] px-4 py-2.5 text-sm font-semibold text-[#F8F0E1] transition hover:bg-[#162C21]"
        >
          Kelola Menu
        </Link>
      </div>

      {/* Metrics */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-[#E5DFD3] bg-white p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#687A70]">
            Menu Terdaftar
          </p>
          <p className="mt-3 text-3xl font-bold tabular-nums text-[#1F3B2D]">
            {totalMenus}
          </p>
          <p className="mt-1 text-xs text-[#5E7066]">
            {bestSellerMenus} ditandai best seller
          </p>
          <Link
            href="/admin/menus"
            className="mt-4 inline-block text-xs font-semibold text-[#1F3B2D] underline underline-offset-4 hover:opacity-75"
          >
            Buka daftar menu
          </Link>
        </div>

        <div className="rounded-xl border border-[#E5DFD3] bg-white p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#687A70]">
            Profil Kedai
          </p>
          <p className="mt-3 text-3xl font-bold text-[#1F3B2D]">
            {hasProfile ? "Tersedia" : "Belum Diisi"}
          </p>
          <p className="mt-1 text-xs text-[#5E7066]">
            Sejarah, visi-misi, jam buka & alamat
          </p>
          <Link
            href="/admin/profile"
            className="mt-4 inline-block text-xs font-semibold text-[#1F3B2D] underline underline-offset-4 hover:opacity-75"
          >
            Perbarui profil
          </Link>
        </div>

        <div className="rounded-xl border border-[#E5DFD3] bg-white p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#687A70]">
            Media Sosial
          </p>
          <p className="mt-3 text-3xl font-bold tabular-nums text-[#1F3B2D]">
            {activeSocials}
            <span className="text-base font-normal text-[#7A8C82]">
              {" "}
              / {totalSocials}
            </span>
          </p>
          <p className="mt-1 text-xs text-[#5E7066]">
            Tautan aktif untuk pengunjung
          </p>
          <Link
            href="/admin/socials"
            className="mt-4 inline-block text-xs font-semibold text-[#1F3B2D] underline underline-offset-4 hover:opacity-75"
          >
            Atur media sosial
          </Link>
        </div>
      </div>

      {/* Section Directory */}
      <div className="overflow-hidden rounded-xl border border-[#E5DFD3] bg-white">
        <div className="border-b border-[#E5DFD3] px-5 py-3.5">
          <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5B7064]">
            Bagian Konten
          </h2>
        </div>

        <div className="divide-y divide-[#EFEAE0]">
          <Link
            href="/admin/menus"
            className="flex items-center justify-between px-5 py-4 transition hover:bg-[#FAF7F2]"
          >
            <div>
              <p className="text-sm font-semibold text-[#1A2E24]">
                Katalog Menu
              </p>
              <p className="text-xs text-[#5E7066]">
                Tambah, ubah harga/deskripsi, atau hapus menu Kopi Hitam, Kopi
                Susu, dan Non Kopi.
              </p>
            </div>
            <span className="text-sm text-[#1F3B2D]">→</span>
          </Link>

          <Link
            href="/admin/profile"
            className="flex items-center justify-between px-5 py-4 transition hover:bg-[#FAF7F2]"
          >
            <div>
              <p className="text-sm font-semibold text-[#1A2E24]">
                Profil & Lokasi Kedai
              </p>
              <p className="text-xs text-[#5E7066]">
                Sesuaikan cerita kedai, misi, jam operasional, dan tautan Google
                Maps.
              </p>
            </div>
            <span className="text-sm text-[#1F3B2D]">→</span>
          </Link>

          <Link
            href="/admin/socials"
            className="flex items-center justify-between px-5 py-4 transition hover:bg-[#FAF7F2]"
          >
            <div>
              <p className="text-sm font-semibold text-[#1A2E24]">
                Tautan Media Sosial
              </p>
              <p className="text-xs text-[#5E7066]">
                Kelola akun Instagram, TikTok, WhatsApp, dan status tampilnya.
              </p>
            </div>
            <span className="text-sm text-[#1F3B2D]">→</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
