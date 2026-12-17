// src/app/page.tsx
import { Suspense } from "react";
import Link from "next/link";
import PublicHeader from "@/components/public/PublicHeader";
import PublicFooter from "@/components/public/PublicFooter";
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
    "Menghadirkan cita rasa asli kampung halaman dari Jawa Barat ke setiap cangkir kopi, dan menjadi simbol kehangatan, kebersamaan, serta kebanggaan lokal yang dikenal dan dicintai oleh semua kalangan.";

  const missionCopy =
    profile?.missionList?.[0] ||
    "Menyajikan berbagai jenis biji kopi khas Jawa Barat dengan cita rasa otentik yang mencerminkan kekayaan alam dan budaya daerah.";

  return (
    <>
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative flex min-h-[calc(100vh-1rem)] items-center bg-[#1F3B2D] pt-24 pb-0 text-white sm:pt-28">
          <div className="mx-auto grid w-full max-w-6xl items-end gap-8 px-5 sm:px-8 lg:grid-cols-12">
            {/* Left Copy */}
            <div className="space-y-6 self-center pb-14 lg:col-span-6 lg:pb-20">
              <div></div>

              <h1 className="text-3xl font-bold leading-[1.18] tracking-tight text-white sm:text-4xl lg:text-[44px]">
                Bangkitkan Fokusmu,
                <br />
                Seduh <span className="text-[#EED8AD]">Kopi Lembur.</span>
              </h1>

              <p className="max-w-xl text-sm leading-relaxed text-[#DCE6E0] sm:text-base">
                Selamat datang di Kopi Lembur – temukan cita rasa kopi terbaik
                dari biji pilihan, diseduh dengan penuh dedikasi. Dari aroma
                khas hingga layanan terbaik, kami hadir untuk menemani setiap
                momen lembur dan istirahat Anda.
              </p>

              <div className="pt-2">
                <Link
                  href="/menu"
                  className="inline-flex items-center gap-2.5 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-[#1A2E24] shadow-sm transition hover:bg-[#F8F0E1]"
                >
                  <span>Explore Menu</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>

            {/* Right Visual */}
            <div className="relative flex h-full items-end justify-center lg:col-span-6">
              <div className="relative flex h-[430px] w-full max-w-xl items-end justify-center sm:h-[520px] lg:h-[600px]">
                <img
                  src="/img/HERO3.png"
                  alt="Tuangan Kopi Lembur ke dalam cangkir"
                  className="h-full w-auto max-w-none -translate-y-12 object-contain object-bottom drop-shadow-[0_24px_35px_rgba(0,0,0,0.35)] sm:-translate-y-16 lg:-translate-y-24"
                />
              </div>
            </div>
          </div>
        </section>

        {/* About Us / Melayani Dari 2025 */}
        <section className="bg-[#FAFBF9] py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#5B7767]">
                ABOUT US
              </p>
              <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-[#1F3B2D] sm:text-4xl">
                Melayani Dari 2025
              </h2>
            </div>

            <div className="mt-14 grid items-center gap-8 lg:grid-cols-12 lg:gap-6">
              <article className="flex flex-col justify-between rounded-3xl border border-[#ECEEE9] bg-white p-8 shadow-[0_14px_36px_-18px_rgba(24,46,34,0.12)] lg:col-span-4">
                <div>
                  <h3 className="mt-6 text-2xl font-bold text-[#1F3B2D]">
                    Visi Kami
                  </h3>

                  <p className="mt-4 text-sm leading-relaxed text-[#4E5E55]">
                    {visionCopy}
                  </p>
                </div>

                <div className="mt-8">
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-2 rounded-full bg-[#1F3B2D] px-6 py-3 text-xs font-semibold text-white transition hover:bg-[#162C21]"
                  >
                    <span>Selengkapnya</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </article>

              <div className="flex items-center justify-center py-2 lg:col-span-4">
                <img
                  src="/img/about.png"
                  alt="Percikan kopi ke dalam cangkir Kopi Lembur"
                  className="max-h-80 w-auto object-contain sm:max-h-96"
                />
              </div>

              <article className="flex flex-col justify-between rounded-3xl border border-[#ECEEE9] bg-white p-8 shadow-[0_14px_36px_-18px_rgba(24,46,34,0.12)] lg:col-span-4">
                <div>
                  <h3 className="mt-6 text-2xl font-bold text-[#1F3B2D]">
                    Misi Kami
                  </h3>

                  <p className="mt-4 text-sm leading-relaxed text-[#4E5E55]">
                    {missionCopy}
                  </p>
                </div>

                <div className="mt-8">
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-2 rounded-full bg-[#1F3B2D] px-6 py-3 text-xs font-semibold text-white transition hover:bg-[#162C21]"
                  >
                    <span>Selengkapnya</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* Best Seller / Pilihan Menu */}
        <section
          style={{ paddingTop: "5.5rem", paddingBottom: "5.5rem" }}
          className="border-t border-[#ECEAE2] bg-[#FAFBF9]"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div style={{ marginBottom: "3.5rem" }} className="text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#5B7767]">
                MENU FAVORIT
              </p>
              <h2
                style={{ marginTop: "0.75rem" }}
                className="text-3xl font-bold tracking-tight text-[#1F3B2D] sm:text-4xl"
              >
                Best Seller Kopi Lembur
              </h2>
            </div>

            {displayMenus.length === 0 ? (
              <p className="text-center text-sm text-[#5E7066]">
                Menu belum tersedia. Tambahkan melalui halaman Admin Panel.
              </p>
            ) : (
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))",
                  columnGap: "2.25rem",
                  rowGap: "2.25rem",
                }}
              >
                {displayMenus.map((item) => (
                  <article
                    key={item.id}
                    className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-[#ECEEE9] bg-white shadow-[0_14px_36px_-18px_rgba(24,46,34,0.12)] transition hover:-translate-y-0.5 hover:border-[#1F3B2D]/25"
                  >
                    <div>
                      <div className="relative h-60 w-full overflow-hidden bg-[#F7F5F0]">
                        <img
                          src={getMenuImage(item.name, item.imageUrl)}
                          alt={item.name}
                          className="h-full w-full object-contain p-5 transition duration-300 group-hover:scale-105"
                        />
                        {item.isBestSeller && (
                          <span className="absolute top-4 right-4 rounded-lg bg-[#FAFBF9] px-3 py-1 text-xs font-semibold text-[#1F3B2D] shadow-xs">
                            Best Seller
                          </span>
                        )}
                      </div>

                      <div
                        style={{ padding: "1.5rem 1.5rem 0.5rem" }}
                        className="space-y-2.5"
                      >
                        <span className="text-xs font-semibold text-[#5B7764]">
                          {CATEGORY_LABEL[item.category]}
                        </span>
                        <h3 className="text-lg font-bold text-[#1A2E24]">
                          {item.name}
                        </h3>
                        {item.description && (
                          <p className="text-xs leading-relaxed text-[#5E7066]">
                            {item.description}
                          </p>
                        )}
                      </div>
                    </div>

                    <div style={{ padding: "1rem 1.5rem 1.5rem" }}>
                      <p className="border-t border-[#EFEAE0] pt-3.5 text-sm font-bold tabular-nums text-[#1F3B2D]">
                        Rp {item.price.toLocaleString("id-ID")}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            )}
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
    <div className="flex min-h-screen flex-col bg-[#FAFBF9] text-[#1A2E24]">
      <PublicHeader />
      <Suspense
        fallback={
          <main className="flex min-h-[70vh] flex-1 items-center justify-center bg-[#1F3B2D] text-sm text-[#DCE6E0]">
            Memuat Kopi Lembur...
          </main>
        }
      >
        <DynamicHomeWrapper />
      </Suspense>
    </div>
  );
}
