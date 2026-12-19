// src/app/admin/(dashboard)/page.tsx
import Link from "next/link";
import { db } from "@/lib/db";
import { getAdminSession } from "@/lib/auth";

const CONTENT_SECTIONS = [
  {
    href: "/admin/menus",
    title: "Katalog Menu",
    desc: "Tambah, ubah harga/deskripsi, atau hapus menu Kopi Hitam, Kopi Susu, dan Non Kopi.",
    badge: "Katalog",
  },
  {
    href: "/admin/profile",
    title: "Profil & Lokasi Kedai",
    desc: "Sesuaikan cerita kedai, misi, jam operasional, dan tautan Google Maps.",
    badge: "Brand",
  },
  {
    href: "/admin/socials",
    title: "Tautan Media Sosial",
    desc: "Kelola akun Instagram, TikTok, WhatsApp, dan status tampilnya.",
    badge: "Kanal",
  },
] as const;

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
      <div className="flex flex-col justify-between gap-4 border-b border-[#0F2A24]/12 pb-6 sm:flex-row sm:items-end">
        <div>
          <p className="font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-[#5B7064]">
            Ringkasan
          </p>
          <h1 className="mt-1.5 font-serif text-3xl font-bold tracking-tight text-[#0F2A24] sm:text-4xl">
            Halo, {session?.name || "Admin Kopi Lembur"}
          </h1>
          <p className="mt-1.5 text-sm text-[#42544A]">
            Kelola katalog menu, profil kedai, dan media sosial Kopi Lembur.
          </p>
        </div>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        <div className="rounded-2xl border border-[#0F2A24]/12 bg-[#F2EEE3]/95 p-6 shadow-xs">
          <div className="flex items-center justify-between gap-2">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#5B7064]">
              Menu Terdaftar
            </p>
            <span className="shrink-0 whitespace-nowrap rounded-full bg-[#0F2A24]/8 px-2.5 py-0.5 text-[11px] font-semibold text-[#0F2A24]">
              {bestSellerMenus} best seller
            </span>
          </div>
          <p className="mt-4 font-serif text-4xl font-bold tabular-nums text-[#0F2A24]">
            {totalMenus}
          </p>
          <p className="mt-1 text-xs text-[#5B7064]">
            {bestSellerMenus} ditandai best seller
          </p>
        </div>

        <div className="rounded-2xl border border-[#0F2A24]/12 bg-[#F2EEE3]/95 p-6 shadow-xs">
          <div className="flex items-center justify-between gap-2">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#5B7064]">
              Profil Kedai
            </p>
            <span
              className={`shrink-0 whitespace-nowrap rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                hasProfile
                  ? "bg-[#E6A23C]/20 text-[#0F2A24]"
                  : "bg-amber-900/10 text-amber-900"
              }`}
            >
              {hasProfile ? "Aktif" : "Belum lengkap"}
            </span>
          </div>
          <p className="mt-4 font-serif text-3xl font-bold text-[#0F2A24]">
            {hasProfile ? "Tersedia" : "Belum Diisi"}
          </p>
          <p className="mt-1 text-xs text-[#5B7064]">
            Sejarah, visi-misi, jam buka &amp; alamat
          </p>
        </div>

        <div className="rounded-2xl border border-[#0F2A24]/12 bg-[#F2EEE3]/95 p-6 shadow-xs">
          <div className="flex items-center justify-between gap-2">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#5B7064]">
              Media Sosial
            </p>
            <span className="shrink-0 whitespace-nowrap rounded-full bg-[#0F2A24]/8 px-2.5 py-0.5 text-[11px] font-semibold text-[#0F2A24]">
              Publik
            </span>
          </div>
          <p className="mt-4 font-serif text-4xl font-bold tabular-nums text-[#0F2A24]">
            {activeSocials}
            <span className="text-xl font-normal text-[#5B7064]">
              {" "}
              / {totalSocials}
            </span>
          </p>
          <p className="mt-1 text-xs text-[#5B7064]">
            Tautan aktif untuk pengunjung
          </p>
        </div>
      </div>

      {/* Section Directory */}
      <section className="rounded-2xl border border-[#0F2A24]/12 bg-[#F2EEE3]/95 p-6 shadow-xs">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#5B7064]">
            Bagian Konten
          </h2>
          <span className="text-xs text-[#5B7064]">Pilih modul</span>
        </div>

        <div className="divide-y divide-[#0F2A24]/10">
          {CONTENT_SECTIONS.map((section) => (
            <Link
              key={section.href}
              href={section.href}
              className="group flex items-center justify-between gap-4 py-4 transition hover:px-2"
            >
              <div>
                <div className="flex items-center gap-2.5">
                  <p className="font-serif text-lg font-semibold text-[#0F2A24] group-hover:text-[#183629]">
                    {section.title}
                  </p>
                  <span className="rounded-md border border-[#0F2A24]/15 bg-[#F6F1E7] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#5B7064]">
                    {section.badge}
                  </span>
                </div>
                <p className="mt-0.5 text-sm text-[#4E6157]">{section.desc}</p>
              </div>
              <span
                className="text-lg text-[#0F2A24]/60 transition group-hover:translate-x-1 group-hover:text-[#E6A23C]"
                aria-hidden="true"
              >
                →
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}