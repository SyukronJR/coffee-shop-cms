# Product Requirements Document (PRD)
**Nama Proyek:** Web Company Profile & CMS Coffee Shop  
**Versi Dokumen:** 1.0 (MVP)  
**Target Stack:** Next.js / React, Tailwind CSS, Relational Database (MySQL/PostgreSQL), Vercel

---

## 1. Ringkasan Eksekutif & Tujuan Produk
### 1.1 Latar Belakang
Coffee shop membutuhkan identitas digital yang modern dan informatif untuk meningkatkan *brand awareness*, memudahkan pelanggan melihat katalog menu, serta mempermudah akses menuju lokasi kedai. Selain itu, pemilik/staf kedai membutuhkan sistem manajemen konten (*Admin Panel*) yang praktis agar pembaruan menu, produk unggulan, hingga profil perusahaan dapat dilakukan secara mandiri tanpa bantuan *developer*.

### 1.2 Tujuan Utama
* **Bagi Pelanggan (User Panel):** Memberikan pengalaman eksplorasi profil kedai, cerita merek, daftar menu interaktif, dan akses kontak/lokasi yang cepat serta responsif di perangkat *mobile* maupun *desktop*.
* **Bagi Pengelola (Admin Panel):** Menyediakan dashboard terpusat untuk mengelola data dinamis (*CRUD*) yang tampil di sisi pelanggan secara *real-time*.

---

## 2. Target Pengguna (User Personas)
1. **Pengunjung / Pelanggan (Public User):**
   * *Kebutuhan:* Melihat daftar harga dan varian kopi/non-kopi sebelum datang atau memesan, mencari lokasi kedai via Google Maps, serta mengecek akun media sosial resmi kedai.
2. **Admin / Pemilik Kedai (Authenticated Admin):**
   * *Kebutuhan:* Menambah menu baru, menandai menu tertentu sebagai *Best Seller*, memperbarui cerita/visi-misi kedai, serta mengubah tautan media sosial dengan antarmuka yang sederhana.

---

## 3. Arsitektur Informasi & Spesifikasi Fitur

### A. User Panel (Public Facing)
Tampilan depan memiliki komponen global berupa **Navigation Bar** (Logo, Home, About, Menu, Contact) dan **Footer** (Informasi singkat, jam operasional, hak cipta).

#### 1. Halaman Home (`/`)
* **Section Hero:**
  * Menampilkan *headline* utama, sub-deskripsi singkat, foto/visual utama kedai atau produk kopi, serta tombol *Call-to-Action* (CTA) yang mengarah ke halaman Menu atau Lokasi.
* **Section Layanan (Our Services):**
  * Menampilkan keunggulan atau layanan utama kedai dalam bentuk *grid cards* (contoh: *Dine-in & Co-working Space*, *Takeaway / Delivery*, *Coffee Beans Supply / Catering*).
* **Section Best Seller (Dinamis dari Admin):**
  * Menampilkan daftar 3–6 produk menu unggulan yang ditandai sebagai *Best Seller* oleh admin (menampilkan foto, nama menu, kategori, dan harga) beserta tombol *"Lihat Semua Menu"*.
* **Section Sosial Media (Dinamis dari Admin):**
  * Menampilkan tautan/kartu interaktif menuju kanal media sosial aktif kedai (contoh: Instagram, TikTok, WhatsApp) untuk mendorong *engagement*.

#### 2. Halaman About (`/about`)
* **Section Motivasi Owner:**
  * Menampilkan kutipan (*quote*), foto, dan cerita singkat mengenai latar belakang atau filosofi pemilik dalam membangun kedai kopi ini.
* **Section Visi & Misi (Dinamis dari Admin):**
  * Menampilkan pernyataan Visi kedai dan poin-poin Misi dalam tata letak dua kolom yang bersih dan mudah dibaca.
* **Section Sejarah Perusahaan (Dinamis dari Admin):**
  * Menampilkan perjalanan atau *milestone* berdirinya kedai dari awal hingga saat ini (dapat disajikan dalam format narasi atau *timeline* vertikal).

#### 3. Halaman Menu (`/menu`)
* **Sistem Filter Kategori (Interaktif):**
  * Tab/tombol filter *client-side* atau *query-based* tanpa *reload* halaman yang berat, terdiri dari:
    1. **Semua Varian** *(Default)*
    2. **Kopi Hitam**
    3. **Kopi Susu**
    4. **Non Kopi**
* **Katalog Menu (Dinamis dari Admin):**
  * Menampilkan daftar kartu menu sesuai filter aktif. Setiap kartu memuat: Foto produk, Nama menu, Kategori, Deskripsi singkat, Harga, dan *badge* "Best Seller" (jika aktif).

#### 4. Halaman Contact (`/contact`)
* **Section Lokasi & Google Maps:**
  * Menampilkan alamat lengkap kedai, jam buka operasional, tombol *"Buka di Google Maps"*, serta *embed* peta interaktif Google Maps.
* **Section Sosial Media (Dinamis dari Admin):**
  * Menampilkan daftar kontak langsung dan media sosial (Instagram, TikTok, WhatsApp, Email) lengkap dengan ikon dan tautan aktif.

---

### B. Admin Panel (Content Management System)
Panel tertutup (`/admin`) yang hanya dapat diakses melalui autentikasi akun admin.

#### 1. Autentikasi Admin (`/admin/login`)
* Form login menggunakan Email/Username dan Password.
* Proteksi rute (*middleware*) agar halaman `/admin/*` tidak bisa diakses tanpa sesi aktif.

#### 2. Manajemen Menu & Best Seller (`/admin/menu`)
* **Create:** Menambah item menu baru (Input: Nama Menu, Kategori [Kopi Hitam / Kopi Susu / Non Kopi], Harga, Deskripsi, Upload Gambar, Status *Best Seller* [Toggle/Checkbox]).
* **Read:** Tabel daftar seluruh menu dengan fitur pencarian dan filter kategori.
* **Update:** Mengedit detail menu, mengganti gambar, atau mengaktifkan/menonaktifkan status **Best Seller** secara langsung (*quick toggle*) agar otomatis tampil/hilang di Section Best Seller halaman Home.
* **Delete:** Menghapus item menu dengan modal konfirmasi.

#### 3. Manajemen Profil Perusahaan (`/admin/company-profile`)
* Form terpusat untuk memperbarui konten teks pada halaman About:
  * **Sejarah Perusahaan:** Editor teks untuk memperbarui narasi sejarah kedai.
  * **Visi & Misi:** Input teks untuk Visi dan daftar poin Misi (bisa tambah/hapus poin misi).
  * *(Opsional)* **Motivasi Owner:** Input nama owner, kutipan/motivasi, dan foto owner agar juga fleksibel diubah sewaktu-waktu.

#### 4. Manajemen Sosial Media (`/admin/social-media`)
* **CRUD Tautan Sosial Media:** Menambah, mengubah, atau menonaktifkan akun sosial media kedai (Input: Nama Platform [Instagram, TikTok, WhatsApp, dll.], Username/Label tampilan, URL tujuan, Status Aktif/Nonaktif).
* Perubahan di sini otomatis menyinkronkan tampilan pada **Section Sosial Media di halaman Home** dan **halaman Contact**.

---

## 4. Kebutuhan Non-Fungsional (Non-Functional Requirements)

| Aspek | Spesifikasi |
| :--- | :--- |
| **Responsivitas** | *Mobile-first design*; tampilan optimal di smartphone (360px+), tablet (768px+), dan desktop (1280px+). |
| **Performa** | Optimasi gambar otomatis (format WebP/lazy loading) agar halaman Menu dan Home dimuat dalam waktu kurang dari 2,5 detik. |
| **Keamanan** | Hashing password admin (bcrypt/Argon2), validasi input form untuk mencegah XSS/SQL Injection, serta pembatasan ukuran file upload gambar (maks. 2MB). |
| **SEO Dasar** | Penggunaan *semantic HTML*, meta title, dan meta description dinamis pada setiap halaman publik (`Home`, `About`, `Menu`, `Contact`). |

---

## 5. Struktur Data Singkat (Database Schema Outline)

1. **`users` (Admin):** `id`, `name`, `email`, `password_hash`, `created_at`
2. **`menus`:** `id`, `name`, `category` (`kopi_hitam` | `kopi_susu` | `non_kopi`), `price`, `description`, `image_url`, `is_best_seller` (boolean), `created_at`, `updated_at`
3. **`company_profiles`:** `id`, `history_text`, `vision_text`, `mission_list` (JSON/Text), `owner_quote`, `owner_name`, `owner_image_url`, `updated_at`
4. **`social_medias`:** `id`, `platform_name`, `handle_label`, `url`, `is_active` (boolean)

---

## 6. Kriteria Keberhasilan (Acceptance Criteria MVP)
* Pengunjung dapat berpindah antar-halaman (`Home`, `About`, `Menu`, `Contact`) dengan navigasi yang mulus tanpa *broken link*.
* Filter kategori pada halaman `Menu` (`Semua Varian`, `Kopi Hitam`, `Kopi Susu`, `Non Kopi`) menampilkan item yang akurat sesuai database.
* Saat Admin mencentang status *Best Seller* pada suatu menu, produk tersebut langsung muncul di `Section Best Seller` halaman `Home`.
* Perubahan pada teks `Sejarah`, `Visi & Misi`, dan daftar `Sosial Media` di Admin Panel langsung tercermin di sisi User Panel.