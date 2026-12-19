// src/components/public/PublicFooter.tsx
"use client";

import type { PublicCompanyProfile, PublicSocialItem } from "@/lib/public-data";

export default function PublicFooter({
  profile,
  socials = [],
}: {
  profile?: PublicCompanyProfile | null;
  socials?: PublicSocialItem[];
}) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const phoneDisplay =
    profile?.phoneNumber?.trim() || "+62 85333110958";
  const phoneHref = `tel:${phoneDisplay.replace(/[^+\d]/g, "")}`;
  const emailDisplay =
    profile?.contactEmail?.trim() || "kopilembur@gmail.com";

  const facebookUrl =
    socials.find((s) => s.platformName.toLowerCase().includes("facebook"))
      ?.url || "#";
  const twitterUrl =
    socials.find(
      (s) =>
        s.platformName.toLowerCase().includes("twitter") ||
        s.platformName.toLowerCase() === "x",
    )?.url || "#";
  const instagramUrl =
    socials.find((s) => s.platformName.toLowerCase().includes("instagram"))
      ?.url || "#";

  return (
    <footer className="relative bg-[#0F2A24] pt-16 pb-10 text-white">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-10 text-center md:grid-cols-3 md:items-start">
          {/* Kolom 1: Contact Us */}
          <div className="flex flex-col items-center space-y-4">
            <h3
              className="text-3xl font-bold tracking-wide text-white"
              style={{ fontFamily: "var(--font-dancing-script), cursive" }}
            >
              Contact Us
            </h3>
            <ul className="space-y-3 text-sm text-white/95">
              <li className="flex items-center justify-center gap-2">
                <svg
                  className="h-4 w-4 shrink-0 fill-current"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5z" />
                </svg>
                <span>
                  {profile?.address?.trim() ||
                    "Pamulang, Kota Tangerang Selatan, Banten"}
                </span>
              </li>
              <li className="flex items-center justify-center gap-2">
                <svg
                  className="h-4 w-4 shrink-0 fill-current"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.07 21 3 13.93 3 5a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2z" />
                </svg>
                <a href={phoneHref} className="hover:underline">
                  Telephone {phoneDisplay}
                </a>
              </li>
              <li className="flex items-center justify-center gap-2">
                <svg
                  className="h-4 w-4 shrink-0 fill-current"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z" />
                </svg>
                <a href={`mailto:${emailDisplay}`} className="hover:underline">
                  {emailDisplay}
                </a>
              </li>
            </ul>
          </div>

          {/* Kolom 2: Kopi Lembur */}
          <div className="flex flex-col items-center space-y-4">
            <h3
              className="text-4xl font-bold tracking-wide text-white"
              style={{ fontFamily: "var(--font-dancing-script), cursive" }}
            >
              Kopi Lembur
            </h3>
            <p className="max-w-xs text-sm leading-relaxed text-white/95">
              Kopi Lembur Menghadirkan Rasa Kopi Terbaik. Dipetik Langsung Oleh
              Petani Lokal.
            </p>
            <div className="flex items-center justify-center gap-2 pt-1">
              <a
                href={facebookUrl}
                target={facebookUrl !== "#" ? "_blank" : undefined}
                rel="noreferrer"
                aria-label="Facebook"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#0F2A24] transition hover:scale-105 hover:bg-[#f8f0e1]"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                  <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                </svg>
              </a>
              <a
                href={twitterUrl}
                target={twitterUrl !== "#" ? "_blank" : undefined}
                rel="noreferrer"
                aria-label="Twitter"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#0F2A24] transition hover:scale-105 hover:bg-[#f8f0e1]"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                  <path d="M22.162 5.656a8.384 8.384 0 0 1-2.402.658A4.196 4.196 0 0 0 21.6 4c-.82.488-1.719.83-2.656 1.015a4.182 4.182 0 0 0-7.126 3.814 11.874 11.874 0 0 1-8.62-4.37 4.168 4.168 0 0 0-.566 2.103c0 1.45.738 2.731 1.86 3.481a4.168 4.168 0 0 1-1.894-.523v.052a4.185 4.185 0 0 0 3.355 4.101 4.21 4.21 0 0 1-1.89.072A4.185 4.185 0 0 0 7.97 16.65a8.394 8.394 0 0 1-6.191 1.732 11.83 11.83 0 0 0 6.41 1.88c7.693 0 11.9-6.373 11.9-11.9 0-.18-.005-.362-.013-.54a8.496 8.496 0 0 0 2.087-2.165z" />
                </svg>
              </a>
              <a
                href={instagramUrl}
                target={instagramUrl !== "#" ? "_blank" : undefined}
                rel="noreferrer"
                aria-label="Instagram"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#0F2A24] transition hover:scale-105 hover:bg-[#f8f0e1]"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Kolom 3: Opening Hours */}
          <div className="flex flex-col items-center space-y-4">
            <h3
              className="text-3xl font-bold tracking-wide text-white"
              style={{ fontFamily: "var(--font-dancing-script), cursive" }}
            >
              Opening Hours
            </h3>
            <div className="space-y-3 text-sm text-white/95">
              <p>Everyday</p>
              <p>{profile?.operationalHours?.trim() || "10.00 Am - 09.00 Pm"}</p>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-14 text-center text-sm text-white/95">
          © {new Date().getFullYear()} All Rights Reserved By Kopi Lembur
        </div>
      </div>

      {/* Tombol Scroll to Top */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Kembali ke atas"
        className="fixed right-6 bottom-6 z-40 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-[#173B32] text-white shadow-lg ring-1 ring-white/10 transition hover:scale-105 hover:bg-[#1F3B2D]"
      >
        <svg
          className="h-5 w-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="m17 11-5-5-5 5" />
          <path d="m17 18-5-5-5 5" />
        </svg>
      </button>
    </footer>
  );
}