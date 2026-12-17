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

  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  async function loadMenus() {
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
        setMenus(data.data ?? []);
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
    loadMenus();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filterCategory]);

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
      await loadMenus();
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
      await loadMenus();
    } catch {
      setFeedback({ type: "error", text: "Gagal menghapus menu." });
    }
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-[#14281D]">Kelola Menu</h1>
        <p className="mt-1 text-sm text-[#52665A]">
          Tambah, ubah, unggah gambar, atau hapus daftar menu Kopi Lembur.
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
        {/* Form Tambah / Edit Menu */}
        <form
          onSubmit={handleSubmit}
          className="h-fit space-y-4 rounded-2xl border border-[#DCE8E0] bg-white p-6 shadow-sm lg:col-span-1"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-[#1B4332]">
              {editingId ? "Edit Menu" : "Tambah Menu Baru"}
            </h2>
            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="cursor-pointer text-xs font-medium text-[#52665A] hover:underline"
              >
                Batal Edit
              </button>
            )}
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-[#1F3529]">
              Nama Menu *
            </label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Contoh: Kopi Susu Lembur"
              className="w-full rounded-xl border border-[#CBDAD1] px-3.5 py-2 text-sm outline-none focus:border-[#1B4332]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#1F3529]">
                Kategori *
              </label>
              <select
                value={form.category}
                onChange={(e) =>
                  setForm({ ...form, category: e.target.value as MenuCategory })
                }
                className="w-full rounded-xl border border-[#CBDAD1] bg-white px-3 py-2 text-sm outline-none focus:border-[#1B4332]"
              >
                <option value="kopi_susu">Kopi Susu</option>
                <option value="kopi_hitam">Kopi Hitam</option>
                <option value="non_kopi">Non Kopi</option>
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-[#1F3529]">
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
                className="w-full rounded-xl border border-[#CBDAD1] px-3.5 py-2 text-sm outline-none focus:border-[#1B4332]"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-[#1F3529]">
              Deskripsi Singkat
            </label>
            <textarea
              rows={3}
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              placeholder="Catatan rasa, bahan utama, atau rekomendasi penyajian..."
              className="w-full rounded-xl border border-[#CBDAD1] px-3.5 py-2 text-sm outline-none focus:border-[#1B4332]"
            />
          </div>

          {/* Upload Gambar Menu */}
          <div className="space-y-2 rounded-xl border border-[#DCE8E0] bg-[#FAFDFB] p-3.5">
            <label className="block text-xs font-semibold text-[#1F3529]">
              Gambar Menu (Upload File atau Path)
            </label>

            <input
              type="file"
              accept="image/png,image/jpeg,image/webp"
              onChange={handleImageUpload}
              disabled={uploadingImage}
              className="block w-full text-xs text-[#52665A] file:mr-3 file:cursor-pointer file:rounded-lg file:border-0 file:bg-[#1B4332] file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-white hover:file:bg-[#143326]"
            />

            {uploadingImage && (
              <p className="text-xs font-medium text-[#1B4332]">
                Mengunggah gambar...
              </p>
            )}

            <input
              type="text"
              value={form.imageUrl}
              onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
              placeholder="/uploads/... atau /img/Americano.png"
              className="w-full rounded-lg border border-[#CBDAD1] bg-white px-3 py-1.5 text-xs outline-none focus:border-[#1B4332]"
            />

            {form.imageUrl && (
              <div className="pt-1">
                <img
                  src={form.imageUrl}
                  alt="Preview gambar menu"
                  className="h-28 w-full rounded-lg border border-[#DCE8E0] bg-white object-contain p-2"
                />
              </div>
            )}
          </div>

          <label className="flex cursor-pointer items-center gap-2.5 pt-1 text-sm text-[#1F3529]">
            <input
              type="checkbox"
              checked={form.isBestSeller}
              onChange={(e) =>
                setForm({ ...form, isBestSeller: e.target.checked })
              }
              className="h-4 w-4 rounded border-[#CBDAD1] accent-[#1B4332]"
            />
            <span>Tandai sebagai Best Seller</span>
          </label>

          <button
            type="submit"
            disabled={submitting || uploadingImage}
            className="w-full cursor-pointer rounded-xl bg-[#1B4332] py-2.5 text-sm font-semibold text-white transition hover:bg-[#143326] disabled:opacity-60"
          >
            {submitting
              ? "Menyimpan..."
              : editingId
                ? "Simpan Perubahan"
                : "Tambah Menu"}
          </button>
        </form>

        {/* Daftar Menu */}
        <div className="space-y-4 lg:col-span-2">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#DCE8E0] bg-white p-4 shadow-sm">
            <div className="flex flex-wrap gap-1.5">
              {(["all", "kopi_susu", "kopi_hitam", "non_kopi"] as const).map(
                (cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setFilterCategory(cat)}
                    className={`cursor-pointer rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                      filterCategory === cat
                        ? "bg-[#1B4332] text-white"
                        : "bg-[#F2F7F4] text-[#354D40] hover:bg-[#E4EFE8]"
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
                loadMenus();
              }}
              className="flex gap-2"
            >
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari nama menu..."
                className="rounded-xl border border-[#CBDAD1] px-3 py-1.5 text-xs outline-none focus:border-[#1B4332]"
              />
              <button
                type="submit"
                className="cursor-pointer rounded-xl bg-[#E8F3EC] px-3 py-1.5 text-xs font-semibold text-[#1B4332] hover:bg-[#D8EAE0]"
              >
                Cari
              </button>
            </form>
          </div>

          <div className="overflow-hidden rounded-2xl border border-[#DCE8E0] bg-white shadow-sm">
            {loading ? (
              <div className="p-8 text-center text-sm text-[#52665A]">
                Memuat daftar menu...
              </div>
            ) : menus.length === 0 ? (
              <div className="p-8 text-center text-sm text-[#52665A]">
                Belum ada menu yang cocok dengan filter saat ini.
              </div>
            ) : (
              <div className="divide-y divide-[#ECF2EE]">
                {menus.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-wrap items-center justify-between gap-4 p-4 hover:bg-[#FAFDFB]"
                  >
                    <div className="flex items-start gap-3.5">
                      {item.imageUrl ? (
                        <img
                          src={item.imageUrl}
                          alt={item.name}
                          className="h-14 w-14 shrink-0 rounded-xl border border-[#DCE8E0] bg-[#F8F0E1]/40 object-contain p-1"
                        />
                      ) : (
                        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-dashed border-[#CBDAD1] bg-[#FAFDFB] text-[10px] font-medium text-[#7A8C82]">
                          No Img
                        </div>
                      )}

                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-sm font-bold text-[#14281D]">
                            {item.name}
                          </h3>
                          <span className="rounded-full bg-[#E8F3EC] px-2.5 py-0.5 text-[11px] font-semibold text-[#1B4332]">
                            {CATEGORY_LABELS[item.category]}
                          </span>
                          {item.isBestSeller && (
                            <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800">
                              Best Seller
                            </span>
                          )}
                        </div>
                        {item.description && (
                          <p className="text-xs text-[#52665A]">
                            {item.description}
                          </p>
                        )}
                        <p className="text-xs font-semibold text-[#1B4332]">
                          Rp {item.price.toLocaleString("id-ID")}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => startEdit(item)}
                        className="cursor-pointer rounded-xl border border-[#CBDAD1] px-3 py-1.5 text-xs font-semibold text-[#1F3529] hover:bg-[#F3F8F5]"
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
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
