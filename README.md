<h1 align="center">Coffee-shop-cms</h1>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16.5.2-000000?style=flat&logo=nextdotjs&logoColor=white" alt="Next.js" />
  <img src="https://img.shields.io/badge/React-19-20232A?style=flat&logo=react&logoColor=61DAFB" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=flat&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/PostgreSQL-Supabase-336791?style=flat&logo=postgresql&logoColor=white" alt="PostgreSQL" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=flat&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Turbopack-Bundler-1F3B2D?style=flat" alt="Turbopack" />
</p>

A full-stack coffee shop company profile, menu catalog, and admin Content Management System (CMS) built with **Next.js (App Router & Turbopack)**, **TypeScript**, **Tailwind CSS**, and **PostgreSQL** to manage menus, best-seller highlights, brand profile content, image uploads, and active social links.

---

## Key Features

* **Public Storefront & Company Profile (`/`, `/about`, `/menu`, `/contact`)**: Responsive multi-page experience featuring a hero section, brand story, vision and mission, filterable and searchable menu catalog, best-seller showcase, operational details, and social links.
* **Menu & Best Seller Management (`/admin/menus`)**: Create, update, delete, filter, and search menu items across categories (`kopi_hitam`, `kopi_susu`, `non_kopi`), toggle `Best Seller` flags, and upload menu images.
* **Image Upload Endpoint (`/api/upload`)**: Authenticated upload handler validating image formats (`JPG`, `PNG`, `WEBP`) and size limits, storing files under `public/uploads/` and returning public URLs.
* **Company Profile CMS (`/admin/profile` & `/api/company-profile`)**: Manage brand history, vision, mission points, owner quote, address, operating hours, and Google Maps links/embed URLs.
* **Social Links CMS (`/admin/socials` & `/api/socials`)**: Manage active social media channels, handles, URLs, and display order.
* **Admin Authentication (`/admin/login` & `/api/auth/*`)**: Session-based admin login and logout protection for CMS routes and write endpoints.

---

## Tech Stack

* **Framework & Runtime**: Next.js 16.5.2 (App Router, Turbopack), React, TypeScript
* **Styling & UI**: Tailwind CSS, Lucide Icons, `Lora` serif typography (`next/font/google`)
* **Database**: PostgreSQL (hosted on Supabase)
* **Local Development Environment**: Windows, Visual Studio Code, Node.js, Git

---

## Folder Structure

```text
coffee-shop-cms/
├── docs/                       # Product requirements and database/API specifications
├── public/
│   ├── img/                    # Static brand and menu visual assets
│   └── uploads/                # Uploaded menu images from the Admin CMS
├── src/
│   ├── app/
│   │   ├── about/              # About Us page
│   │   ├── admin/              # Admin login and CMS pages (menus, profile, socials)
│   │   ├── api/                # REST endpoints (auth, menus, company-profile, socials, upload)
│   │   ├── contact/            # Location, operating hours, and social links page
│   │   ├── menu/               # Full menu catalog with category filter & search
│   │   ├── globals.css         # Global styles and font theme configuration
│   │   ├── layout.tsx          # Root layout with Lora font setup
│   │   └── page.tsx            # Landing page (Hero, About preview, Best Seller grid)
│   ├── components/             # Reusable public and admin UI components
│   ├── lib/                    # Database connection, auth session helpers, and public queries
│   └── types/                  # Shared TypeScript definitions
├── next.config.ts              # Next.js configuration
├── package.json                # Project scripts and dependencies
└── README.md                   # Project documentation
```

## Local Setup

1. **Clone the repository**:
   ```bash
   git clone https://github.com/SyukronJR/coffee-shop-cms.git
   cd coffee-shop-cms
   ```
2. **Install dependencies**:
   ```bash
   npm install
   ```
3. **Configure environment variables**: Create a `.env.local` file in the project root (do not commit this file to Git) and set your PostgreSQL connection string (`DATABASE_URL`) and session secret (`ADMIN_SESSION_SECRET`). Refer to `docs/database_schema_api_specification.md` for the database schema and API details.
4. **Run the development server or build for production**:
   ```bash
   npm run dev
   # or for production build verification
   npm run build
   npm run start
   ```
5. **Open in browser**: Visit `http://localhost:3000` for the storefront and `http://localhost:3000/admin/login` for the Admin CMS.

## Author

Developed by **Muhammad Syukron** ([GitHub: SyukronJR](https://github.com/SyukronJR)).
