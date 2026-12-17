# Database Schema & API Specification
**Proyek:** Web Company Profile & CMS Coffee Shop  
**Referensi:** `PRD.md` (Versi 1.0)

---

## 1. Database Schema (SQL DDL - PostgreSQL / MySQL)

Berikut adalah struktur tabel relasional yang mendukung seluruh fitur pada **User Panel** dan **Admin Panel**.

### 1.1 Tabel `users` (Akun Admin)
Menyimpan kredensial administrator yang berhak mengakses `/admin`.

```sql
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 1.2 Tabel `menus` (Katalog Menu & Best Seller)
Menyimpan daftar produk minuman beserta kategori filter dan status *Best Seller*.

```sql
CREATE TABLE menus (
    id SERIAL PRIMARY KEY,
    name VARCHAR(120) NOT NULL,
    category VARCHAR(50) NOT NULL CHECK (category IN ('kopi_hitam', 'kopi_susu', 'non_kopi')),
    price DECIMAL(10, 2) NOT NULL,
    description TEXT,
    image_url VARCHAR(255),
    is_best_seller BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Index untuk mempercepat filter kategori dan query Best Seller di halaman Home
CREATE INDEX idx_menus_category ON menus(category);
CREATE INDEX idx_menus_best_seller ON menus(is_best_seller);
```

### 1.3 Tabel `company_profiles` (Profil, Sejarah, Visi Misi & Owner)
Menyimpan data tunggal (*single-row configuration*) untuk konten halaman **About** dan informasi lokasi/kontak.

```sql
CREATE TABLE company_profiles (
    id SERIAL PRIMARY KEY,
    history_text TEXT NOT NULL,
    vision_text TEXT NOT NULL,
    mission_list JSONB NOT NULL, -- Array of strings, contoh: ["Misi 1", "Misi 2"]
    owner_name VARCHAR(100),
    owner_quote TEXT,
    owner_image_url VARCHAR(255),
    address TEXT,
    google_maps_embed_url TEXT,
    google_maps_direct_url VARCHAR(255),
    operational_hours VARCHAR(150),
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 1.4 Tabel `social_medias` (Tautan Sosial Media)
Menyimpan daftar akun media sosial yang tampil dinamis di **Home** dan **Contact**.

```sql
CREATE TABLE social_medias (
    id SERIAL PRIMARY KEY,
    platform_name VARCHAR(50) NOT NULL, -- Contoh: 'Instagram', 'TikTok', 'WhatsApp'
    handle_label VARCHAR(100) NOT NULL, -- Contoh: '@kopisenja.id'
    url VARCHAR(255) NOT NULL,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

---

## 2. Data Seeder Awal (Contoh Data)

Gunakan *query* ini untuk mengisi data awal saat inisialisasi proyek:

```sql
-- 1. Seeder Profil Perusahaan
INSERT INTO company_profiles (
    history_text, vision_text, mission_list, owner_name, owner_quote, address, operational_hours
) VALUES (
    'Berdiri sejak tahun 2022 dari garasi kecil dengan satu mesin espresso...',
    'Menjadi ruang ketiga yang hangat dan menyajikan kopi nusantara berkualitas bagi semua kalangan.',
    '["Bekerja sama langsung dengan petani kopi lokal.", "Menciptakan suasana kedai yang nyaman untuk bekerja dan berdiskusi.", "Menjaga konsistensi rasa di setiap cangkir."]',
    'Budi Santoso',
    'Secangkir kopi yang baik selalu dimulai dari niat baik dan biji yang dirawat sepenuh hati.',
    'Jl. Senopati No. 45, Kebayoran Baru, Jakarta Selatan',
    'Senin - Minggu: 08.00 - 22.00 WIB'
);

-- 2. Seeder Menu Awal
INSERT INTO menus (name, category, price, description, is_best_seller) VALUES
('Americano Nusantara', 'kopi_hitam', 22000, 'Espresso blend Arabika Gayo dan Flores dengan air mineral.', TRUE),
('Kopi Susu Gula Aren', 'kopi_susu', 25000, 'Perpaduan espresso, susu segar, dan gula aren organik.', TRUE),
('Matcha Latte Ceremonial', 'non_kopi', 28000, 'Bubuk matcha asli Jepang dengan susu creamy.', FALSE);

-- 3. Seeder Sosial Media
INSERT INTO social_medias (platform_name, handle_label, url, is_active) VALUES
('Instagram', '@kopikita.jkt', 'https://instagram.com/kopikita.jkt', TRUE),
('TikTok', '@kopikita.jkt', 'https://tiktok.com/@kopikita.jkt', TRUE),
('WhatsApp', '+62 812-3456-7890', 'https://wa.me/6281234567890', TRUE);
```

---

## 3. Spesifikasi Endpoint API (RESTful)

### A. Public Endpoints (Untuk User Panel - Tanpa Login)

| Method | Endpoint | Deskripsi | Query Params / Payload |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/home` | Mengambil data ringkasan untuk halaman Home (daftar menu `is_best_seller = true` & sosial media aktif). | - |
| `GET` | `/api/menus` | Mengambil seluruh daftar menu untuk halaman Menu. | `?category=kopi_hitam` *(opsional: `kopi_hitam`, `kopi_susu`, `non_kopi`)* |
| `GET` | `/api/company-profile` | Mengambil data sejarah, visi, misi, motivasi owner, dan alamat untuk halaman About & Contact. | - |
| `GET` | `/api/social-medias` | Mengambil daftar sosial media yang statusnya `is_active = true`. | - |

### B. Admin Endpoints (Terproteksi JWT / Session Cookie)

#### 1. Autentikasi
| Method | Endpoint | Deskripsi | Request Body |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/admin/login` | Validasi kredensial dan membuat sesi/token admin. | `{ "email": "...", "password": "..." }` |
| `POST` | `/api/admin/logout` | Menghapus sesi/token admin. | - |

#### 2. Manajemen Menu & Best Seller
| Method | Endpoint | Deskripsi | Request Body |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/admin/menus` | Mengambil semua menu (termasuk pencarian/filter admin). | `?search=...&category=...` |
| `POST` | `/api/admin/menus` | Menambah item menu baru (`multipart/form-data` untuk gambar). | `name`, `category`, `price`, `description`, `image`, `is_best_seller` |
| `PUT` | `/api/admin/menus/:id` | Mengubah seluruh data item menu. | `name`, `category`, `price`, `description`, `image` *(opsional)*, `is_best_seller` |
| `PATCH` | `/api/admin/menus/:id/best-seller` | *Quick toggle* untuk mengubah status `is_best_seller` saja. | `{ "is_best_seller": true/false }` |
| `DELETE` | `/api/admin/menus/:id` | Menghapus item menu beserta file gambarnya. | - |

#### 3. Manajemen Profil Perusahaan
| Method | Endpoint | Deskripsi | Request Body |
| :--- | :--- | :--- | :--- |
| `PUT` | `/api/admin/company-profile` | Memperbarui data sejarah, visi, misi, motivasi owner, dan info lokasi. | `history_text`, `vision_text`, `mission_list`, `owner_name`, `owner_quote`, `address`, `google_maps_embed_url` |

#### 4. Manajemen Sosial Media
| Method | Endpoint | Deskripsi | Request Body |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/admin/social-medias` | Mengambil semua data sosial media (aktif & nonaktif). | - |
| `POST` | `/api/admin/social-medias` | Menambah akun sosial media baru. | `{ "platform_name": "...", "handle_label": "...", "url": "...", "is_active": true }` |
| `PUT` | `/api/admin/social-medias/:id` | Mengubah link, label, atau status aktif sosial media. | `{ "platform_name": "...", "handle_label": "...", "url": "...", "is_active": true/false }` |
| `DELETE` | `/api/admin/social-medias/:id` | Menghapus akun sosial media. | - |