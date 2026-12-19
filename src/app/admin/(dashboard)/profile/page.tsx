// src/app/admin/(dashboard)/profile/page.tsx
"use client";

import { useEffect, useState, FormEvent, ChangeEvent } from "react";

export default function AdminProfilePage() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const [form, setForm] = useState({
    ownerName: "",
    ownerQuote: "",
    ownerImageUrl: "",
    address: "",
    operationalHours: "",
    phoneNumber: "",
    contactEmail: "",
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
            ownerName: p.ownerName ?? "",
            ownerQuote: p.ownerQuote ?? "",
            ownerImageUrl: p.ownerImageUrl ?? "",
            address: p.address ?? "",
            operationalHours: p.operationalHours ?? "",
            phoneNumber: p.phoneNumber ?? "",
            contactEmail: p.contactEmail ?? "",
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

  async function handleImageUpload(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingImage(true);
    setFeedback(null);

    try {
      const body = new FormData();
      body.append("file", file);

      const res = await fetch("/api/upload", {
        method: "POST",
        body,
      });
      const data = await res.json();

      if (!res.ok || !data.success || !data.url) {
        setFeedback({
          type: "error",
          text: data.error || "Gagal mengunggah gambar.",
        });
      } else {
        setForm((prev) => ({ ...prev, ownerImageUrl: data.url }));
        setFeedback({
          type: "success",
          text: "Gambar berhasil diunggah. Klik Simpan Profil Kedai untuk menerapkan.",
        });
      }
    } catch {
      setFeedback({ type: "error", text: "Gagal mengunggah gambar." });
    } finally {
      setUploadingImage(false);
      e.target.value = "";
    }
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaving(true);
    setFeedback(null);

    try {
      const res = await fetch("/api/company-profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ownerName: form.ownerName.trim(),
          ownerQuote: form.ownerQuote.trim(),
          ownerImageUrl: form.ownerImageUrl.trim(),
          address: form.address.trim(),
          operationalHours: form.operationalHours.trim(),
          phoneNumber: form.phoneNumber.trim(),
          contactEmail: form.contactEmail.trim(),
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
      {/* Header */}
      <div className="border-b border-[#0F2A24]/12 pb-5">
        <p className="font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-[#5B7064]">
          Brand
        </p>
        <h1 className="mt-1 font-serif text-3xl font-bold tracking-tight text-[#0F2A24]">
          Profil Kedai
        </h1>
        <p className="mt-1 text-sm text-[#42544A]">
          Atur kesan pesan singkat beserta gambar, alamat, jam operasional, dan
          kontak footer Kopi Lembur.
        </p>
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

      {loading ? (
        <div className="rounded-2xl border border-[#0F2A24]/12 bg-[#F2EEE3]/95 p-8 text-center text-sm text-[#5B7064]">
          Memuat profil kedai...
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* 1. Kesan Pesan Singkat & Gambar */}
          <section className="space-y-4 rounded-2xl border border-[#0F2A24]/12 bg-[#F2EEE3]/95 p-6 shadow-xs">
            <div className="flex items-center justify-between border-b border-[#0F2A24]/10 pb-3">
              <h2 className="font-serif text-xl font-bold text-[#0F2A24]">
                Kesan Pesan Singkat &amp; Gambar
              </h2>
              <span className="rounded-md border border-[#0F2A24]/15 bg-[#F6F1E7] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#5B7064]">
                Quote
              </span>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#0F2A24]">
                  Nama Pemilik / Tim
                </label>
                <input
                  type="text"
                  value={form.ownerName}
                  onChange={(e) =>
                    setForm({ ...form, ownerName: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#0F2A24]/20 bg-white px-3.5 py-2 text-sm outline-none focus:border-[#0F2A24]"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#0F2A24]">
                  Kesan Pesan Singkat
                </label>
                <input
                  type="text"
                  value={form.ownerQuote}
                  onChange={(e) =>
                    setForm({ ...form, ownerQuote: e.target.value })
                  }
                  placeholder="Secangkir kopi yang pas sering kali jadi teman terbaik..."
                  className="w-full rounded-xl border border-[#0F2A24]/20 bg-white px-3.5 py-2 text-sm outline-none focus:border-[#0F2A24]"
                />
              </div>
            </div>

            <div className="space-y-2.5 rounded-xl border border-[#0F2A24]/12 bg-[#F6F1E7] p-4">
              <label className="block text-xs font-semibold text-[#0F2A24]">
                Gambar Kesan Pesan Singkat (Upload File atau URL/Path)
              </label>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={handleImageUpload}
                  disabled={uploadingImage}
                  className="block w-full text-xs text-[#42544A] file:mr-3 file:cursor-pointer file:rounded-lg file:border-0 file:bg-[#0F2A24] file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-[#F6F1E7] hover:file:bg-[#183629]"
                />
                {uploadingImage && (
                  <span className="shrink-0 text-xs font-medium text-[#0F2A24]">
                    Mengunggah...
                  </span>
                )}
              </div>
              <input
                type="text"
                value={form.ownerImageUrl}
                onChange={(e) =>
                  setForm({ ...form, ownerImageUrl: e.target.value })
                }
                placeholder="/uploads/... atau /img/owner.jpg"
                className="w-full rounded-lg border border-[#0F2A24]/20 bg-white px-3 py-2 text-xs outline-none focus:border-[#0F2A24]"
              />
              {form.ownerImageUrl && (
                <img
                  src={form.ownerImageUrl}
                  alt="Preview gambar kesan pesan singkat"
                  className="h-32 w-full rounded-lg border border-[#0F2A24]/12 bg-white object-contain p-2 sm:w-56"
                />
              )}
            </div>
          </section>

          {/* 2. Alamat, Jam Operasional & Kontak Footer */}
          <section className="space-y-4 rounded-2xl border border-[#0F2A24]/12 bg-[#F2EEE3]/95 p-6 shadow-xs">
            <div className="flex items-center justify-between border-b border-[#0F2A24]/10 pb-3">
              <h2 className="font-serif text-xl font-bold text-[#0F2A24]">
                Alamat, Jam Operasional &amp; Kontak Footer
              </h2>
              <span className="rounded-md border border-[#0F2A24]/15 bg-[#F6F1E7] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#5B7064]">
                Contact
              </span>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#0F2A24]">
                  Alamat (Footer &amp; Halaman Contact)
                </label>
                <input
                  type="text"
                  value={form.address}
                  onChange={(e) =>
                    setForm({ ...form, address: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#0F2A24]/20 bg-white px-3.5 py-2 text-sm outline-none focus:border-[#0F2A24]"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#0F2A24]">
                  Jam Operasional (Footer &amp; Halaman Contact)
                </label>
                <input
                  type="text"
                  value={form.operationalHours}
                  onChange={(e) =>
                    setForm({ ...form, operationalHours: e.target.value })
                  }
                  placeholder="Setiap hari: 10.00 - 21.00 WIB"
                  className="w-full rounded-xl border border-[#0F2A24]/20 bg-white px-3.5 py-2 text-sm outline-none focus:border-[#0F2A24]"
                />
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#0F2A24]">
                  Nomor Telepon (Footer)
                </label>
                <input
                  type="tel"
                  value={form.phoneNumber}
                  onChange={(e) =>
                    setForm({ ...form, phoneNumber: e.target.value })
                  }
                  placeholder="0812-3456-7890"
                  className="w-full rounded-xl border border-[#0F2A24]/20 bg-white px-3.5 py-2 text-sm outline-none focus:border-[#0F2A24]"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#0F2A24]">
                  Email (Footer)
                </label>
                <input
                  type="email"
                  value={form.contactEmail}
                  onChange={(e) =>
                    setForm({ ...form, contactEmail: e.target.value })
                  }
                  placeholder="halo@kopilembur.id"
                  className="w-full rounded-xl border border-[#0F2A24]/20 bg-white px-3.5 py-2 text-sm outline-none focus:border-[#0F2A24]"
                />
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#0F2A24]">
                  Google Maps Direct URL
                </label>
                <input
                  type="text"
                  value={form.googleMapsDirectUrl}
                  onChange={(e) =>
                    setForm({ ...form, googleMapsDirectUrl: e.target.value })
                  }
                  placeholder="https://maps.google.com/?q=..."
                  className="w-full rounded-xl border border-[#0F2A24]/20 bg-white px-3.5 py-2 text-sm outline-none focus:border-[#0F2A24]"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#0F2A24]">
                  Google Maps Embed URL
                </label>
                <input
                  type="text"
                  value={form.googleMapsEmbedUrl}
                  onChange={(e) =>
                    setForm({ ...form, googleMapsEmbedUrl: e.target.value })
                  }
                  placeholder="https://www.google.com/maps/embed?..."
                  className="w-full rounded-xl border border-[#0F2A24]/20 bg-white px-3.5 py-2 text-sm outline-none focus:border-[#0F2A24]"
                />
              </div>
            </div>
          </section>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={saving || uploadingImage}
              className="cursor-pointer rounded-xl bg-[#0F2A24] px-6 py-2.5 text-sm font-semibold text-[#F6F1E7] shadow-sm transition hover:bg-[#183629] disabled:opacity-60"
            >
              {saving ? "Menyimpan..." : "Simpan Profil Kedai"}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}