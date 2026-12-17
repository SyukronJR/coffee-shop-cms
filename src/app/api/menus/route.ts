// src/app/api/menus/route.ts
import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getAdminSession } from "@/lib/auth";

const ALLOWED_CATEGORIES = ["kopi_hitam", "kopi_susu", "non_kopi"] as const;
type MenuCategory = (typeof ALLOWED_CATEGORIES)[number];

interface MenuDbRow {
  id: number;
  name: string;
  category: MenuCategory;
  price: number;
  description: string | null;
  image_url: string | null;
  is_best_seller: boolean;
  created_at: string;
  updated_at: string;
}

function mapMenuRow(row: MenuDbRow) {
  return {
    id: row.id,
    name: row.name,
    category: row.category,
    price: Number(row.price),
    description: row.description ?? "",
    imageUrl: row.image_url ?? "",
    isBestSeller: Boolean(row.is_best_seller),
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category")?.trim() || "";
    const bestSellerParam = searchParams.get("bestSeller")?.trim() || "";
    const search = searchParams.get("search")?.trim() || "";

    const conditions: string[] = [];
    const values: unknown[] = [];

    if (category && category !== "all") {
      if (!ALLOWED_CATEGORIES.includes(category as MenuCategory)) {
        return NextResponse.json(
          { success: false, error: "Kategori menu tidak valid." },
          { status: 400 },
        );
      }
      values.push(category);
      conditions.push(`category = $${values.length}`);
    }

    if (bestSellerParam === "true" || bestSellerParam === "1") {
      conditions.push("is_best_seller = TRUE");
    } else if (bestSellerParam === "false" || bestSellerParam === "0") {
      conditions.push("is_best_seller = FALSE");
    }

    if (search) {
      values.push(`%${search}%`);
      conditions.push(
        `(name ILIKE $${values.length} OR COALESCE(description, '') ILIKE $${values.length})`,
      );
    }

    const whereClause =
      conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";

    const query = `
      SELECT id, name, category, price, description, image_url, is_best_seller, created_at, updated_at
      FROM menus
      ${whereClause}
      ORDER BY is_best_seller DESC, id ASC
    `;

    const result = await db.query<MenuDbRow>(query, values);
    return NextResponse.json(
      { success: true, data: result.rows.map(mapMenuRow) },
      { status: 200 },
    );
  } catch (error) {
    console.error("GET /api/menus error:", error);
    return NextResponse.json(
      { success: false, error: "Gagal memuat daftar menu." },
      { status: 500 },
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json(
        {
          success: false,
          error: "Akses ditolak. Silakan login terlebih dahulu.",
        },
        { status: 401 },
      );
    }

    const body = await request.json();
    const name = typeof body?.name === "string" ? body.name.trim() : "";
    const category =
      typeof body?.category === "string" ? body.category.trim() : "";
    const rawPrice = Number(body?.price);
    const description =
      typeof body?.description === "string" ? body.description.trim() : "";
    const imageUrl =
      typeof body?.imageUrl === "string"
        ? body.imageUrl.trim()
        : typeof body?.image_url === "string"
          ? body.image_url.trim()
          : "";
    const isBestSeller = Boolean(
      body?.isBestSeller ?? body?.is_best_seller ?? false,
    );

    if (!name) {
      return NextResponse.json(
        { success: false, error: "Nama menu wajib diisi." },
        { status: 400 },
      );
    }

    if (!ALLOWED_CATEGORIES.includes(category as MenuCategory)) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Kategori harus salah satu dari: kopi_hitam, kopi_susu, non_kopi.",
        },
        { status: 400 },
      );
    }

    if (!Number.isInteger(rawPrice) || rawPrice < 0) {
      return NextResponse.json(
        { success: false, error: "Harga menu harus berupa angka bulat >= 0." },
        { status: 400 },
      );
    }

    const insertResult = await db.query<MenuDbRow>(
      `INSERT INTO menus (name, category, price, description, image_url, is_best_seller)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING id, name, category, price, description, image_url, is_best_seller, created_at, updated_at`,
      [
        name,
        category,
        rawPrice,
        description || null,
        imageUrl || null,
        isBestSeller,
      ],
    );

    return NextResponse.json(
      {
        success: true,
        message: "Menu berhasil ditambahkan.",
        data: mapMenuRow(insertResult.rows[0]),
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("POST /api/menus error:", error);
    return NextResponse.json(
      { success: false, error: "Gagal menambahkan menu baru." },
      { status: 500 },
    );
  }
}
