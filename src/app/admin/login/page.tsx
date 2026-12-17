// src/app/admin/login/page.tsx
"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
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
    <main className="flex min-h-screen items-center justify-center bg-[#F8F0E1]/65 px-4 py-10">
      <div className="w-full max-w-md rounded-3xl border border-[#E5DFD3] bg-white p-8 shadow-[0_18px_45px_-18px_rgba(31,59,45,0.2)]">
        <div className="mb-7 text-center">
          <div className="mx-auto mb-3 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#1F3B2D] text-base font-bold text-[#F8F0E1]">
            KL
          </div>
          <span className="inline-block rounded-full bg-[#F8F0E1] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#1F3B2D]">
            Kopi Lembur CMS
          </span>
          <h1 className="mt-3 text-2xl font-bold tracking-tight text-[#1A2E24]">
            Login Admin Panel
          </h1>
          <p className="mt-1 text-sm text-[#5E7066]">
            Masuk untuk mengelola menu, profil kedai, dan media sosial.
          </p>
        </div>

        {error && (
          <div className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="email"
              className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#1F3B2D]"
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
              placeholder="admin@kopilembur.local"
              className="w-full rounded-xl border border-[#DCE3DE] bg-[#FAF7F2]/60 px-4 py-2.5 text-sm text-[#1A2E24] outline-none transition focus:border-[#1F3B2D] focus:bg-white focus:ring-2 focus:ring-[#1F3B2D]/15"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#1F3B2D]"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              className="w-full rounded-xl border border-[#DCE3DE] bg-[#FAF7F2]/60 px-4 py-2.5 text-sm text-[#1A2E24] outline-none transition focus:border-[#1F3B2D] focus:bg-white focus:ring-2 focus:ring-[#1F3B2D]/15"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="mt-2 w-full rounded-xl bg-[#1F3B2D] py-3 text-sm font-semibold text-[#F8F0E1] transition hover:bg-[#162C21] disabled:opacity-60 cursor-pointer"
          >
            {loading ? "Memproses..." : "Masuk ke Dashboard"}
          </button>
        </form>
      </div>
    </main>
  );
}
