// src/components/public/PublicFooter.tsx
import Link from "next/link";
import type { PublicCompanyProfile, PublicSocialItem } from "@/lib/public-data";

interface PublicFooterProps {
  profile: PublicCompanyProfile | null;
  socials: PublicSocialItem[];
}

export default function PublicFooter({ profile, socials }: PublicFooterProps) {
  return (
    <footer className="border-t border-[#E5DFD3] bg-[#1F3B2D] text-[#F8F0E1]">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 sm:px-8 md:grid-cols-3">
        <div className="space-y-2">
          <p className="text-sm font-bold uppercase tracking-[0.16em]">
            Kopi Lembur
          </p>
          <p className="max-w-xs text-xs leading-relaxed text-[#F8F0E1]/80">
            {profile?.ownerQuote ||
              "Ruang seduh hangat untuk menemani fokus, obrolan panjang, dan waktu lembur."}
          </p>
        </div>

        <div className="space-y-2 text-xs">
          <p className="font-semibold uppercase tracking-[0.14em] text-[#F8F0E1]/70">
            Lokasi & Jam Buka
          </p>
          <p className="text-[#F8F0E1]/90">
            {profile?.address || "Pamulang & Tangerang Selatan, Banten"}
          </p>
          <p className="text-[#F8F0E1]/80">
            {profile?.operationalHours || "Setiap hari: 10.00 - 23.00 WIB"}
          </p>
          <div className="flex gap-4 pt-2">
            <Link
              href="/about"
              className="underline underline-offset-4 hover:text-white"
            >
              Tentang Kami
            </Link>
            <Link
              href="/contact"
              className="underline underline-offset-4 hover:text-white"
            >
              Kontak
            </Link>
          </div>
        </div>

        <div className="space-y-2 text-xs">
          <p className="font-semibold uppercase tracking-[0.14em] text-[#F8F0E1]/70">
            Jejaring Sosial
          </p>
          {socials.length === 0 ? (
            <p className="text-[#F8F0E1]/75">Belum ada tautan aktif.</p>
          ) : (
            <ul className="space-y-1.5">
              {socials.map((soc) => (
                <li key={soc.id}>
                  <a
                    href={soc.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#F8F0E1]/90 hover:text-white hover:underline underline-offset-4"
                  >
                    <span>{soc.platformName}</span>
                    <span className="text-[#F8F0E1]/65">
                      ({soc.handleLabel})
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="border-t border-white/10 px-5 py-4 text-center text-xs text-[#F8F0E1]/70 sm:px-8">
        © {new Date().getFullYear()} Kopi Lembur. Seluruh hak cipta dilindungi.
      </div>
    </footer>
  );
}
