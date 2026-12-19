// src/app/admin/(dashboard)/menus/page.tsx
"use client";

import { useEffect, useState, FormEvent, ChangeEvent } from "react";

type MenuCategory = "kopi_hitam" | "kopi_susu" | "non_kopi";

interface MenuItem {
  id: number;
  name: string;
  category: MenuCategory;
  price: number;
  description: string;
  imageUrl: string;
  isBestSeller: boolean;
}

const CATEGORY_LABELS: Record<MenuCategory, string> = {
  kopi_hitam: "Kopi Hitam",
  kopi_susu: "Kopi Susu",
  non_kopi: "Non Kopi",
};

const PAGE_SIZE = 4;

const EMPTY_FORM = {
  name: "",
  category: "kopi_susu" as MenuCategory,
  price: "",
  description: "",
  imageUrl: "",
  isBestSeller: false,
};

export default function AdminMenusPage() {
  const [menus, setMenus] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterCategory, setFilterCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  async function loadMenus(targetPage?: number) {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (filterCategory !== "all") params.set("category", filterCategory);
      if (searchQuery.trim()) params.set("search", searchQuery.trim());

      const queryString = params.toString();
      const res = await fetch(
        `/api/menus${queryString ? `?${queryString}` : ""}`,
        { cache: "no-store" },
      );
      const data = await res.json();
      if (res.ok && data.success) {
        const list: MenuItem[] = data.data ?? [];
        setMenus(list);

        const totalPages = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
        const nextPage = targetPage ?? currentPage;
        setCurrentPage(Math.min(nextPage, totalPages));
      } else {
        setFeedback({
          type: "error",
          text: data.error || "Gagal memuat data menu.",
        });
      }
    } catch {
      setFeedback({ type: "error", text: "Gagal terhubung ke server." });
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    setCurrentPage(1);
    loadMenus(1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filterCategory]);

  const totalPages = Math.max(1, Math.ceil(menus.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * PAGE_SIZE;
  const paginatedMenus = menus.slice(startIndex, startIndex + PAGE_SIZE);

  function startEdit(item: MenuItem) {
    setEditingId(item.id);
    setFeedback(null);
    setForm({
      name: item.name,
      category: item.category,
      price: String(item.price),
      description: item.description,
      imageUrl: item.imageUrl,
      isBestSeller: item.isBestSeller,
    });
  }

  function resetForm() {
    setEditingId(null);
    setForm(EMPTY_FORM);
  }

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
        setForm((prev) => ({ ...prev, imageUrl: data.url }));
        setFeedback({
          type: "success",
          text: "Gambar berhasil diunggah. Klik Simpan untuk menyimpan ke menu.",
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
    setSubmitting(true);
    setFeedback(null);

    const payload = {
      name: form.name.trim(),
      category: form.category,
      price: Number(form.price),
      description: form.description.trim(),
      imageUrl: form.imageUrl.trim(),
      isBestSeller: form.isBestSeller,
    };

    try {
      const url = editingId ? `/api/menus/${editingId}` : "/api/menus";
      const method = editingId ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        setFeedback({
          type: "error",
          text: data.error || "Gagal menyimpan menu.",
        });
        setSubmitting(false);
        return;
      }

      setFeedback({
        type: "success",
        text:
          data.message ||
          (editingId
            ? "Menu berhasil diperbarui."
            : "Menu berhasil ditambahkan."),
      });
      resetForm();
      await loadMenus(editingId ? safePage : 1);
    } catch {
      setFeedback({ type: "error", text: "Gagal menyimpan data menu." });
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDelete(id: number, name: string) {
    const confirmed = window.confirm(`Hapus menu "${name}"?`);
    if (!confirmed) return;

    setFeedback(null);
    try {
      const res = await fetch(`/api/menus/${id}`, { method: "DELETE" });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setFeedback({
          type: "error",
          text: data.error || "Gagal menghapus menu.",
        });
        return;
      }

      if (editingId === id) resetForm();
      setFeedback({ type: "success", text: data.message || "Menu dihapus." });
      await loadMenus(safePage);
    } catch {
      setFeedback({ type: "error", text: "Gagal menghapus menu." });
    }
  }

  return (
    <div className="space-y-6">
      <div className="border-b border-[#0F2A24]/12 pb-5">
        <p className="font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-[#5B7064]">
          Katalog
        </p>
        <h1 className="mt-1 font-serif text-3xl font-bold tracking-tight text-[#0F2A24]">
          Kelola Menu
        </h1>
        <p className="mt-1 text-sm text-[#42544A]">
          Tambah, ubah, unggah gambar, atau hapus daftar menu Kopi Lembur.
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

      {/* Bar Filter & Search Full-Width di atas Form + Daftar Menu */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#0F2A24]/12 bg-[#F2EEE3]/95 p-4 shadow-xs">
        <div className="flex flex-wrap gap-1.5">
          {(["all", "kopi_susu", "kopi_hitam", "non_kopi"] as const).map(
            (cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilterCategory(cat)}
                className={`cursor-pointer rounded-xl px-3.5 py-1.5 text-xs font-semibold transition ${
                  filterCategory === cat
                    ? "bg-[#0F2A24] text-[#F6F1E7]"
                    : "bg-[#F6F1E7] text-[#0F2A24] hover:bg-[#0F2A24]/10"
                }`}
              >
                {cat === "all" ? "Semua" : CATEGORY_LABELS[cat]}
              </button>
            ),
          )}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            setCurrentPage(1);
            loadMenus(1);
          }}
          className="flex w-full gap-2 sm:w-auto"
        >
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari nama menu..."
            className="w-full rounded-xl border border-[#0F2A24]/20 bg-white px-3.5 py-1.5 text-xs outline-none focus:border-[#0F2A24] sm:w-64"
          />
          <button
            type="submit"
            className="cursor-pointer rounded-xl bg-[#E6A23C] px-4 py-1.5 text-xs font-bold text-[#0F2A24] transition hover:bg-[#d8942e]"
          >
            Cari
          </button>
        </form>
      </div>

      <div className="grid items-start gap-8 lg:grid-cols-3">
        {/* Form Tambah / Edit Menu */}
        <form
          onSubmit={handleSubmit}
          className="space-y-4 rounded-2xl border border-[#0F2A24]/12 bg-[#F2EEE3]/95 p-6 shadow-xs lg:col-span-1"
        >
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-xl font-bold text-[#0F2A24]">
              {editingId ? "Edit Menu" : "Tambah Menu Baru"}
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
              Nama Menu *
            </label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Contoh: Kopi Susu Lembur"
              className="w-full rounded-xl border border-[#0F2A24]/20 bg-white px-3.5 py-2 text-sm outline-none focus:border-[#0F2A24]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#0F2A24]">
                Kategori *
              </label>
              <select
                value={form.category}
                onChange={(e) =>
                  setForm({ ...form, category: e.target.value as MenuCategory })
                }
                className="w-full rounded-xl border border-[#0F2A24]/20 bg-white px-3 py-2 text-sm outline-none focus:border-[#0F2A24]"
              >
                <option value="kopi_susu">Kopi Susu</option>
                <option value="kopi_hitam">Kopi Hitam</option>
                <option value="non_kopi">Non Kopi</option>
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-[#0F2A24]">
                Harga (Rp) *
              </label>
              <input
                type="number"
                required
                min={0}
                step={500}
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
                placeholder="18000"
                className="w-full rounded-xl border border-[#0F2A24]/20 bg-white px-3.5 py-2 text-sm outline-none focus:border-[#0F2A24]"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-[#0F2A24]">
              Deskripsi Singkat
            </label>
            <textarea
              rows={3}
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              placeholder="Catatan rasa, bahan utama, atau rekomendasi penyajian..."
              className="w-full rounded-xl border border-[#0F2A24]/20 bg-white px-3.5 py-2 text-sm outline-none focus:border-[#0F2A24]"
            />
          </div>

          {/* Upload Gambar Menu */}
          <div className="space-y-2 rounded-xl border border-[#0F2A24]/12 bg-[#F6F1E7] p-3.5">
            <label className="block text-xs font-semibold text-[#0F2A24]">
              Gambar Menu (Upload File atau Path)
            </label>

            <input
              type="file"
              accept="image/png,image/jpeg,image/webp"
              onChange={handleImageUpload}
              disabled={uploadingImage}
              className="block w-full text-xs text-[#42544A] file:mr-3 file:cursor-pointer file:rounded-lg file:border-0 file:bg-[#0F2A24] file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-[#F6F1E7] hover:file:bg-[#183629]"
            />

            {uploadingImage && (
              <p className="text-xs font-medium text-[#0F2A24]">
                Mengunggah gambar...
              </p>
            )}

            <input
              type="text"
              value={form.imageUrl}
              onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
              placeholder="/uploads/... atau /img/Americano.png"
              className="w-full rounded-lg border border-[#0F2A24]/20 bg-white px-3 py-1.5 text-xs outline-none focus:border-[#0F2A24]"
            />

            {form.imageUrl && (
              <div className="pt-1">
                <img
                  src={form.imageUrl}
                  alt="Preview gambar menu"
                  className="h-24 w-full rounded-lg border border-[#0F2A24]/12 bg-white object-contain p-2"
                />
              </div>
            )}
          </div>

          <label className="flex cursor-pointer items-center gap-2.5 pt-1 text-sm text-[#0F2A24]">
            <input
              type="checkbox"
              checked={form.isBestSeller}
              onChange={(e) =>
                setForm({ ...form, isBestSeller: e.target.checked })
              }
              className="h-4 w-4 rounded border-[#0F2A24]/30 accent-[#0F2A24]"
            />
            <span>Tandai sebagai Best Seller</span>
          </label>

          <button
            type="submit"
            disabled={submitting || uploadingImage}
            className="w-full cursor-pointer rounded-xl bg-[#0F2A24] py-2.5 text-sm font-semibold text-[#F6F1E7] transition hover:bg-[#183629] disabled:opacity-60"
          >
            {submitting
              ? "Menyimpan..."
              : editingId
                ? "Simpan Perubahan"
                : "Tambah Menu"}
          </button>
        </form>

        {/* Daftar Menu + Bottom Prev/Next */}
        <div className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[#0F2A24]/12 bg-[#F2EEE3]/95 shadow-xs lg:col-span-2">
          {loading ? (
            <div className="p-8 text-center text-sm text-[#5B7064]">
              Memuat daftar menu...
            </div>
          ) : menus.length === 0 ? (
            <div className="p-8 text-center text-sm text-[#5B7064]">
              Belum ada menu yang cocok dengan filter saat ini.
            </div>
          ) : (
            <>
              <div className="divide-y divide-[#0F2A24]/10">
                {paginatedMenus.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-wrap items-center justify-between gap-4 p-4 transition hover:bg-[#F6F1E7]/70"
                  >
                    <div className="flex items-start gap-3.5">
                      {item.imageUrl ? (
                        <img
                          src={item.imageUrl}
                          alt={item.name}
                          className="h-14 w-14 shrink-0 rounded-xl border border-[#0F2A24]/12 bg-white object-contain p-1"
                        />
                      ) : (
                        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-dashed border-[#0F2A24]/25 bg-[#F6F1E7] text-[10px] font-medium text-[#5B7064]">
                          No Img
                        </div>
                      )}

                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-sm font-bold text-[#0F2A24]">
                            {item.name}
                          </h3>
                          <span className="rounded-full bg-[#0F2A24]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#0F2A24]">
                            {CATEGORY_LABELS[item.category]}
                          </span>
                          {item.isBestSeller && (
                            <span className="rounded-full bg-[#E6A23C]/25 px-2.5 py-0.5 text-[11px] font-semibold text-[#0F2A24]">
                              Best Seller
                            </span>
                          )}
                        </div>
                        {item.description && (
                          <p className="line-clamp-2 text-xs text-[#42544A]">
                            {item.description}
                          </p>
                        )}
                        <p className="text-xs font-semibold text-[#0F2A24]">
                          Rp {item.price.toLocaleString("id-ID")}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => startEdit(item)}
                        className="cursor-pointer rounded-xl border border-[#0F2A24]/20 bg-white px-3 py-1.5 text-xs font-semibold text-[#0F2A24] hover:bg-[#F6F1E7]"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(item.id, item.name)}
                        className="cursor-pointer rounded-xl border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-100"
                      >
                        Hapus
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Bottom Prev / Next */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#0F2A24]/12 bg-[#F6F1E7] px-4 py-3 text-xs">
                <p className="text-[#5B7064]">
                  Menampilkan{" "}
                  <span className="font-semibold text-[#0F2A24]">
                    {startIndex + 1}–
                    {Math.min(startIndex + PAGE_SIZE, menus.length)}
                  </span>{" "}
                  dari{" "}
                  <span className="font-semibold text-[#0F2A24]">
                    {menus.length}
                  </span>{" "}
                  menu
                </p>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={safePage <= 1}
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    aria-label="Halaman sebelumnya"
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#0F2A24]/20 bg-white px-3.5 py-1.5 font-semibold text-[#0F2A24] transition hover:bg-[#0F2A24]/5 disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    <svg
                      className="h-3.5 w-3.5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="m15 18-6-6 6-6" />
                    </svg>
                    <span>Prev</span>
                  </button>

                  <span className="px-2 font-mono text-[11px] font-semibold text-[#0F2A24]">
                    {safePage} / {totalPages}
                  </span>

                  <button
                    type="button"
                    disabled={safePage >= totalPages}
                    onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                    aria-label="Halaman berikutnya"
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#0F2A24]/20 bg-white px-3.5 py-1.5 font-semibold text-[#0F2A24] transition hover:bg-[#0F2A24]/5 disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    <span>Next</span>
                    <svg
                      className="h-3.5 w-3.5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="m9 18 6-6-6-6" />
                    </svg>
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}