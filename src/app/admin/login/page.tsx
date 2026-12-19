// src/app/admin/login/page.tsx
"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [logoError, setLogoError] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setError(data.error || "Login gagal. Periksa kembali kredensial Anda.");
        setLoading(false);
        return;
      }

      router.push("/admin");
      router.refresh();
    } catch {
      setError("Gagal terhubung ke server.");
      setLoading(false);
    }
  }

  return (
    <main className="bg-coffee-pattern-cream relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-10 text-[#183629]">
      {/* Overlay lembut agar pola kopi tetap subtle & card menonjol */}
      <div
        className="pointer-events-none absolute inset-0 bg-[#F2EEE3]/70"
        aria-hidden="true"
      />

      <div className="relative w-full max-w-md rounded-3xl border border-[#183629]/15 bg-[#FAF7F2]/95 p-7 shadow-[0_24px_60px_-24px_rgba(24,54,41,0.35)] backdrop-blur-sm sm:p-9">

        <div className="mb-7 flex flex-col items-center text-center">
          <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-2xl border border-[#183629]/15 bg-white p-1.5 shadow-sm">
            {logoError ? (
              <span className="font-serif text-xl font-bold text-[#183629]">
                KL
              </span>
            ) : (
              <img
                src="/img/logo.jpg"
                alt="Logo Kopi Lembur"
                onError={() => setLogoError(true)}
                className="h-full w-full object-contain"
              />
            )}
          </div>

          <h1 className="mt-2 font-serif text-2xl font-bold tracking-tight text-[#183629]">
            Login Admin Panel
          </h1>

          <p className="mt-1.5 max-w-xs text-sm leading-relaxed text-[#4E5E55]">
            Masuk untuk mengelola menu, profil kedai, dan tautan media sosial.
          </p>
        </div>

        {error && (
          <div
            role="alert"
            className="mb-5 rounded-2xl border border-red-200 bg-red-50/90 px-4 py-3 text-sm font-medium text-red-700"
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="email"
              className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.14em] text-[#183629]"
            >
              Email Admin
            </label>
            <input
              id="email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Masukkan Email Anda"
              className="w-full rounded-xl border border-[#183629]/15 bg-white px-4 py-3 text-sm text-[#183629] placeholder:text-[#7A8A81] outline-none transition focus:border-[#183629] focus:ring-4 focus:ring-[#183629]/10"
            />
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <label
                htmlFor="password"
                className="block text-[11px] font-bold uppercase tracking-[0.14em] text-[#183629]"
              >
                Password
              </label>
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="cursor-pointer text-[11px] font-semibold text-[#4E5E55] transition hover:text-[#183629]"
              >
                {showPassword ? "Sembunyikan" : "Tampilkan"}
              </button>
            </div>

            <div className="relative">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Masukkan password admin"
                className="w-full rounded-xl border border-[#183629]/15 bg-white py-3 pr-12 pl-4 text-sm text-[#183629] placeholder:text-[#7A8A81] outline-none transition focus:border-[#183629] focus:ring-4 focus:ring-[#183629]/10"
              />

              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={
                  showPassword ? "Sembunyikan password" : "Lihat password"
                }
                aria-pressed={showPassword}
                className="absolute inset-y-0 right-0 flex cursor-pointer items-center px-3.5 text-[#4E5E55] transition hover:text-[#183629]"
              >
                {showPassword ? (
                  <svg
                    className="h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                    <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                    <path d="M14.12 14.12a3 3 0 1 1-4.24-4.24" />
                    <line x1="1" y1="1" x2="23" y2="23" />
                  </svg>
                ) : (
                  <svg
                    className="h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="mt-2 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#183629] py-3 text-sm font-bold text-[#F6F1E7] shadow-[0_10px_24px_-10px_rgba(24,54,41,0.7)] transition hover:bg-[#10261C] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? (
              <>
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-[#F6F1E7]/30 border-t-[#F6F1E7]" />
                <span>Memproses...</span>
              </>
            ) : (
              <span>Masuk ke Dashboard</span>
            )}
          </button>
        </form>
      </div>
    </main>
  );
}