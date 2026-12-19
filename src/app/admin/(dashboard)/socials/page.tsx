// src/app/admin/(dashboard)/socials/page.tsx
"use client";

import { useEffect, useState, FormEvent } from "react";

interface SocialItem {
  id: number;
  platformName: string;
  handleLabel: string;
  url: string;
  isActive: boolean;
}

const EMPTY_SOCIAL = {
  platformName: "",
  handleLabel: "",
  url: "",
  isActive: true,
};

function PlatformBadgeIcon({ platformName }: { platformName: string }) {
  const key = platformName.toLowerCase();

  if (key.includes("instagram")) {
    return (
      <svg
        className="h-4 w-4"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        aria-hidden="true"
      >
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  if (key.includes("tiktok")) {
    return (
      <svg
        className="h-4 w-4"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
      </svg>
    );
  }

  if (key.includes("whatsapp") || key.includes("wa")) {
    return (
      <svg
        className="h-4 w-4"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        aria-hidden="true"
      >
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      </svg>
    );
  }

  return (
    <svg
      className="h-4 w-4"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
    >
      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
    </svg>
  );
}

export default function AdminSocialsPage() {
  const [socials, setSocials] = useState<SocialItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState(EMPTY_SOCIAL);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  async function loadSocials() {
    setLoading(true);
    try {
      const res = await fetch("/api/socials", { cache: "no-store" });
      const data = await res.json();
      if (res.ok && data.success) {
        setSocials(data.data ?? []);
      } else {
        setFeedback({
          type: "error",
          text: data.error || "Gagal memuat media sosial.",
        });
      }
    } catch {
      setFeedback({ type: "error", text: "Gagal terhubung ke server." });
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadSocials();
  }, []);

  function startEdit(item: SocialItem) {
    setEditingId(item.id);
    setFeedback(null);
    setForm({
      platformName: item.platformName,
      handleLabel: item.handleLabel,
      url: item.url,
      isActive: item.isActive,
    });
  }

  function resetForm() {
    setEditingId(null);
    setForm(EMPTY_SOCIAL);
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setFeedback(null);

    try {
      const url = editingId ? `/api/socials/${editingId}` : "/api/socials";
      const method = editingId ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          platformName: form.platformName.trim(),
          handleLabel: form.handleLabel.trim(),
          url: form.url.trim(),
          isActive: form.isActive,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        setFeedback({
          type: "error",
          text: data.error || "Gagal menyimpan media sosial.",
        });
        setSubmitting(false);
        return;
      }

      setFeedback({
        type: "success",
        text: data.message || "Media sosial berhasil disimpan.",
      });
      resetForm();
      await loadSocials();
    } catch {
      setFeedback({ type: "error", text: "Gagal terhubung ke server." });
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDelete(id: number, label: string) {
    if (!window.confirm(`Hapus media sosial "${label}"?`)) return;
    setFeedback(null);
    try {
      const res = await fetch(`/api/socials/${id}`, { method: "DELETE" });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setFeedback({
          type: "error",
          text: data.error || "Gagal menghapus media sosial.",
        });
        return;
      }
      if (editingId === id) resetForm();
      setFeedback({
        type: "success",
        text: data.message || "Media sosial dihapus.",
      });
      await loadSocials();
    } catch {
      setFeedback({ type: "error", text: "Gagal menghapus media sosial." });
    }
  }

  const activeCount = socials.filter((s) => s.isActive).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-3 border-b border-[#0F2A24]/12 pb-5 sm:flex-row sm:items-end">
        <div>
          <p className="font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-[#5B7064]">
            Kanal
          </p>
          <h1 className="mt-1 font-serif text-3xl font-bold tracking-tight text-[#0F2A24]">
            Media Sosial
          </h1>
          <p className="mt-1 text-sm text-[#42544A]">
            Kelola tautan Instagram, TikTok, WhatsApp, atau kanal sosial lainnya.
          </p>
        </div>

        <span className="w-fit rounded-full border border-[#0F2A24]/15 bg-[#F2EEE3] px-3.5 py-1 text-xs font-semibold text-[#0F2A24]">
          {activeCount} / {socials.length} aktif
        </span>
      </div>

      {feedback && (
        <div
          className={`rounded-xl border px-4 py-3 text-sm ${
            feedback.type === "success"
              ? "border-emerald-300/70 bg-emerald-50 text-emerald-900"
              : "border-red-300/70 bg-red-50 text-red-800"
          }`}
        >
          {feedback.text}
        </div>
      )}

      <div className="grid items-start gap-8 lg:grid-cols-3">
        {/* Form Tambah / Edit */}
        <form
          onSubmit={handleSubmit}
          className="space-y-4 rounded-2xl border border-[#0F2A24]/12 bg-[#F2EEE3]/95 p-6 shadow-xs lg:col-span-1"
        >
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-xl font-bold text-[#0F2A24]">
              {editingId ? "Edit Media Sosial" : "Tambah Media Sosial"}
            </h2>
            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="cursor-pointer text-xs font-medium text-[#5B7064] hover:underline"
              >
                Batal Edit
              </button>
            )}
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-[#0F2A24]">
              Nama Platform *
            </label>
            <input
              type="text"
              required
              value={form.platformName}
              onChange={(e) =>
                setForm({ ...form, platformName: e.target.value })
              }
              placeholder="Contoh: Instagram"
              className="w-full rounded-xl border border-[#0F2A24]/20 bg-white px-3.5 py-2 text-sm outline-none focus:border-[#0F2A24]"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-[#0F2A24]">
              Label / Handle *
            </label>
            <input
              type="text"
              required
              value={form.handleLabel}
              onChange={(e) =>
                setForm({ ...form, handleLabel: e.target.value })
              }
              placeholder="Contoh: @kopilembur"
              className="w-full rounded-xl border border-[#0F2A24]/20 bg-white px-3.5 py-2 text-sm outline-none focus:border-[#0F2A24]"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-[#0F2A24]">
              URL Tautan *
            </label>
            <input
              type="url"
              required
              value={form.url}
              onChange={(e) => setForm({ ...form, url: e.target.value })}
              placeholder="https://instagram.com/kopilembur"
              className="w-full rounded-xl border border-[#0F2A24]/20 bg-white px-3.5 py-2 text-sm outline-none focus:border-[#0F2A24]"
            />
          </div>

          <label className="flex cursor-pointer items-center gap-2.5 pt-1 text-sm text-[#0F2A24]">
            <input
              type="checkbox"
              checked={form.isActive}
              onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
              className="h-4 w-4 rounded border-[#0F2A24]/30 accent-[#0F2A24]"
            />
            <span>Aktifkan tautan ini</span>
          </label>

          <button
            type="submit"
            disabled={submitting}
            className="w-full cursor-pointer rounded-xl bg-[#0F2A24] py-2.5 text-sm font-semibold text-[#F6F1E7] transition hover:bg-[#183629] disabled:opacity-60"
          >
            {submitting
              ? "Menyimpan..."
              : editingId
                ? "Simpan Perubahan"
                : "Tambah Media Sosial"}
          </button>
        </form>

        {/* Daftar Media Sosial */}
        <div className="overflow-hidden rounded-2xl border border-[#0F2A24]/12 bg-[#F2EEE3]/95 shadow-xs lg:col-span-2">
          {loading ? (
            <div className="p-8 text-center text-sm text-[#5B7064]">
              Memuat daftar media sosial...
            </div>
          ) : socials.length === 0 ? (
            <div className="p-8 text-center text-sm text-[#5B7064]">
              Belum ada data media sosial.
            </div>
          ) : (
            <div className="divide-y divide-[#0F2A24]/10">
              {socials.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-wrap items-center justify-between gap-4 p-4 transition hover:bg-[#F6F1E7]/70"
                >
                  <div className="flex min-w-0 items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#0F2A24]/12 bg-[#0F2A24] text-[#E6A23C]">
                      <PlatformBadgeIcon platformName={item.platformName} />
                    </div>

                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-sm font-bold text-[#0F2A24]">
                          {item.platformName}
                        </h3>
                        <span className="text-xs font-medium text-[#5B7064]">
                          ({item.handleLabel})
                        </span>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                            item.isActive
                              ? "bg-[#E6A23C]/25 text-[#0F2A24]"
                              : "bg-[#0F2A24]/10 text-[#5B7064]"
                          }`}
                        >
                          {item.isActive ? "Aktif" : "Nonaktif"}
                        </span>
                      </div>
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 break-all text-xs font-medium text-[#0F2A24]/85 underline decoration-[#E6A23C] underline-offset-4 hover:text-[#0F2A24]"
                      >
                        <span>{item.url}</span>
                        <span aria-hidden="true">↗</span>
                      </a>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    <button
                      type="button"
                      onClick={() => startEdit(item)}
                      className="cursor-pointer rounded-xl border border-[#0F2A24]/20 bg-white px-3 py-1.5 text-xs font-semibold text-[#0F2A24] hover:bg-[#F6F1E7]"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(item.id, item.handleLabel)}
                      className="cursor-pointer rounded-xl border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-100"
                    >
                      Hapus
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}