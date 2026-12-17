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

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-[#14281D]">Media Sosial</h1>
        <p className="mt-1 text-sm text-[#52665A]">
          Kelola tautan Instagram, TikTok, WhatsApp, atau kanal sosial lainnya.
        </p>
      </div>

      {feedback && (
        <div
          className={`rounded-xl border px-4 py-3 text-sm ${
            feedback.type === "success"
              ? "border-emerald-200 bg-emerald-50 text-emerald-800"
              : "border-red-200 bg-red-50 text-red-700"
          }`}
        >
          {feedback.text}
        </div>
      )}

      <div className="grid gap-8 lg:grid-cols-3">
        <form
          onSubmit={handleSubmit}
          className="h-fit space-y-4 rounded-2xl border border-[#DCE8E0] bg-white p-6 shadow-sm lg:col-span-1"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-[#1B4332]">
              {editingId ? "Edit Media Sosial" : "Tambah Media Sosial"}
            </h2>
            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="text-xs font-medium text-[#52665A] hover:underline cursor-pointer"
              >
                Batal Edit
              </button>
            )}
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-[#1F3529]">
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
              className="w-full rounded-xl border border-[#CBDAD1] px-3.5 py-2 text-sm outline-none focus:border-[#1B4332]"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-[#1F3529]">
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
              className="w-full rounded-xl border border-[#CBDAD1] px-3.5 py-2 text-sm outline-none focus:border-[#1B4332]"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-[#1F3529]">
              URL Tautan *
            </label>
            <input
              type="url"
              required
              value={form.url}
              onChange={(e) => setForm({ ...form, url: e.target.value })}
              placeholder="https://instagram.com/kopilembur"
              className="w-full rounded-xl border border-[#CBDAD1] px-3.5 py-2 text-sm outline-none focus:border-[#1B4332]"
            />
          </div>

          <label className="flex items-center gap-2.5 pt-1 text-sm text-[#1F3529] cursor-pointer">
            <input
              type="checkbox"
              checked={form.isActive}
              onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
              className="h-4 w-4 rounded border-[#CBDAD1] accent-[#1B4332]"
            />
            <span>Aktifkan tautan ini</span>
          </label>

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-xl bg-[#1B4332] py-2.5 text-sm font-semibold text-white transition hover:bg-[#143326] disabled:opacity-60 cursor-pointer"
          >
            {submitting
              ? "Menyimpan..."
              : editingId
                ? "Simpan Perubahan"
                : "Tambah Media Sosial"}
          </button>
        </form>

        <div className="overflow-hidden rounded-2xl border border-[#DCE8E0] bg-white shadow-sm lg:col-span-2">
          {loading ? (
            <div className="p-8 text-center text-sm text-[#52665A]">
              Memuat daftar media sosial...
            </div>
          ) : socials.length === 0 ? (
            <div className="p-8 text-center text-sm text-[#52665A]">
              Belum ada data media sosial.
            </div>
          ) : (
            <div className="divide-y divide-[#ECF2EE]">
              {socials.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-wrap items-center justify-between gap-4 p-4 hover:bg-[#FAFDFB]"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm font-bold text-[#14281D]">
                        {item.platformName}
                      </h3>
                      <span className="text-xs font-medium text-[#52665A]">
                        ({item.handleLabel})
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                          item.isActive
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-stone-100 text-stone-600"
                        }`}
                      >
                        {item.isActive ? "Aktif" : "Nonaktif"}
                      </span>
                    </div>
                    <p className="break-all text-xs text-[#1B4332]">
                      {item.url}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => startEdit(item)}
                      className="rounded-xl border border-[#CBDAD1] px-3 py-1.5 text-xs font-semibold text-[#1F3529] hover:bg-[#F3F8F5] cursor-pointer"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(item.id, item.handleLabel)}
                      className="rounded-xl border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-100 cursor-pointer"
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
