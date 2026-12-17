// src/app/admin/(dashboard)/profile/page.tsx
"use client";

import { useEffect, useState, FormEvent } from "react";

export default function AdminProfilePage() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const [form, setForm] = useState({
    historyText: "",
    visionText: "",
    missionsText: "",
    ownerName: "",
    ownerQuote: "",
    ownerImageUrl: "",
    address: "",
    operationalHours: "",
    googleMapsEmbedUrl: "",
    googleMapsDirectUrl: "",
  });

  useEffect(() => {
    async function loadProfile() {
      setLoading(true);
      try {
        const res = await fetch("/api/company-profile", { cache: "no-store" });
        const data = await res.json();
        if (res.ok && data.success && data.data) {
          const p = data.data;
          setForm({
            historyText: p.historyText ?? "",
            visionText: p.visionText ?? "",
            missionsText: Array.isArray(p.missionList)
              ? p.missionList.join("\n")
              : "",
            ownerName: p.ownerName ?? "",
            ownerQuote: p.ownerQuote ?? "",
            ownerImageUrl: p.ownerImageUrl ?? "",
            address: p.address ?? "",
            operationalHours: p.operationalHours ?? "",
            googleMapsEmbedUrl: p.googleMapsEmbedUrl ?? "",
            googleMapsDirectUrl: p.googleMapsDirectUrl ?? "",
          });
        }
      } catch {
        setFeedback({ type: "error", text: "Gagal memuat profil kedai." });
      } finally {
        setLoading(false);
      }
    }

    loadProfile();
  }, []);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaving(true);
    setFeedback(null);

    const missionList = form.missionsText
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean);

    try {
      const res = await fetch("/api/company-profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          historyText: form.historyText.trim(),
          visionText: form.visionText.trim(),
          missionList,
          ownerName: form.ownerName.trim(),
          ownerQuote: form.ownerQuote.trim(),
          ownerImageUrl: form.ownerImageUrl.trim(),
          address: form.address.trim(),
          operationalHours: form.operationalHours.trim(),
          googleMapsEmbedUrl: form.googleMapsEmbedUrl.trim(),
          googleMapsDirectUrl: form.googleMapsDirectUrl.trim(),
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        setFeedback({
          type: "error",
          text: data.error || "Gagal menyimpan profil kedai.",
        });
        setSaving(false);
        return;
      }

      setFeedback({
        type: "success",
        text: data.message || "Profil kedai berhasil diperbarui.",
      });
    } catch {
      setFeedback({ type: "error", text: "Gagal terhubung ke server." });
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#14281D]">Profil Kedai</h1>
        <p className="mt-1 text-sm text-[#52665A]">
          Atur cerita singkat, visi & misi, informasi pemilik, jam buka, serta
          lokasi Kopi Lembur.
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

      {loading ? (
        <div className="rounded-2xl border border-[#DCE8E0] bg-white p-8 text-center text-sm text-[#52665A]">
          Memuat profil kedai...
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="space-y-6 rounded-2xl border border-[#DCE8E0] bg-white p-6 shadow-sm"
        >
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-[#1F3529]">
              Sejarah / Cerita Kopi Lembur *
            </label>
            <textarea
              rows={4}
              required
              value={form.historyText}
              onChange={(e) =>
                setForm({ ...form, historyText: e.target.value })
              }
              className="w-full rounded-xl border border-[#CBDAD1] px-3.5 py-2.5 text-sm outline-none focus:border-[#1B4332]"
            />
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#1F3529]">
                Visi *
              </label>
              <textarea
                rows={3}
                required
                value={form.visionText}
                onChange={(e) =>
                  setForm({ ...form, visionText: e.target.value })
                }
                className="w-full rounded-xl border border-[#CBDAD1] px-3.5 py-2.5 text-sm outline-none focus:border-[#1B4332]"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#1F3529]">
                Misi (1 misi per baris)
              </label>
              <textarea
                rows={4}
                value={form.missionsText}
                onChange={(e) =>
                  setForm({ ...form, missionsText: e.target.value })
                }
                placeholder={
                  "Menyajikan kopi berkualitas\nMenjaga konsistensi rasa"
                }
                className="w-full rounded-xl border border-[#CBDAD1] px-3.5 py-2.5 text-sm outline-none focus:border-[#1B4332]"
              />
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#1F3529]">
                Nama Pemilik / Tim
              </label>
              <input
                type="text"
                value={form.ownerName}
                onChange={(e) =>
                  setForm({ ...form, ownerName: e.target.value })
                }
                className="w-full rounded-xl border border-[#CBDAD1] px-3.5 py-2 text-sm outline-none focus:border-[#1B4332]"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#1F3529]">
                Jam Operasional
              </label>
              <input
                type="text"
                value={form.operationalHours}
                onChange={(e) =>
                  setForm({ ...form, operationalHours: e.target.value })
                }
                placeholder="Setiap hari: 10.00 - 23.00 WIB"
                className="w-full rounded-xl border border-[#CBDAD1] px-3.5 py-2 text-sm outline-none focus:border-[#1B4332]"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#1F3529]">
                URL Foto Pemilik (Opsional)
              </label>
              <input
                type="text"
                value={form.ownerImageUrl}
                onChange={(e) =>
                  setForm({ ...form, ownerImageUrl: e.target.value })
                }
                className="w-full rounded-xl border border-[#CBDAD1] px-3.5 py-2 text-sm outline-none focus:border-[#1B4332]"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-[#1F3529]">
              Kutipan / Quote Pemilik
            </label>
            <input
              type="text"
              value={form.ownerQuote}
              onChange={(e) => setForm({ ...form, ownerQuote: e.target.value })}
              className="w-full rounded-xl border border-[#CBDAD1] px-3.5 py-2 text-sm outline-none focus:border-[#1B4332]"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-[#1F3529]">
              Alamat Lengkap Kedai
            </label>
            <input
              type="text"
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              className="w-full rounded-xl border border-[#CBDAD1] px-3.5 py-2 text-sm outline-none focus:border-[#1B4332]"
            />
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#1F3529]">
                Google Maps Direct URL
              </label>
              <input
                type="text"
                value={form.googleMapsDirectUrl}
                onChange={(e) =>
                  setForm({ ...form, googleMapsDirectUrl: e.target.value })
                }
                placeholder="https://maps.google.com/?q=..."
                className="w-full rounded-xl border border-[#CBDAD1] px-3.5 py-2 text-sm outline-none focus:border-[#1B4332]"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#1F3529]">
                Google Maps Embed URL
              </label>
              <input
                type="text"
                value={form.googleMapsEmbedUrl}
                onChange={(e) =>
                  setForm({ ...form, googleMapsEmbedUrl: e.target.value })
                }
                placeholder="https://www.google.com/maps/embed?..."
                className="w-full rounded-xl border border-[#CBDAD1] px-3.5 py-2 text-sm outline-none focus:border-[#1B4332]"
              />
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={saving}
              className="rounded-xl bg-[#1B4332] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#143326] disabled:opacity-60 cursor-pointer"
            >
              {saving ? "Menyimpan..." : "Simpan Profil Kedai"}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
