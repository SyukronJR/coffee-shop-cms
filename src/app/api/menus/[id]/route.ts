// src/app/api/menus/[id]/route.ts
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

function parseId(rawId: string): number | null {
  const id = Number(rawId);
  if (!Number.isInteger(id) || id <= 0) return null;
  return id;
}

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  try {
    const { id: rawId } = await context.params;
    const id = parseId(rawId);
    if (!id) {
      return NextResponse.json(
        { success: false, error: "ID menu tidak valid." },
        { status: 400 },
      );
    }

    const result = await db.query<MenuDbRow>(
      `SELECT id, name, category, price, description, image_url, is_best_seller, created_at, updated_at
       FROM menus WHERE id = $1`,
      [id],
    );

    if (result.rows.length === 0) {
      return NextResponse.json(
        { success: false, error: "Menu tidak ditemukan." },
        { status: 404 },
      );
    }

    return NextResponse.json(
      { success: true, data: mapMenuRow(result.rows[0]) },
      { status: 200 },
    );
  } catch (error) {
    console.error("GET /api/menus/[id] error:", error);
    return NextResponse.json(
      { success: false, error: "Gagal memuat detail menu." },
      { status: 500 },
    );
  }
}

export async function PUT(
  request: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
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

    const { id: rawId } = await context.params;
    const id = parseId(rawId);
    if (!id) {
      return NextResponse.json(
        { success: false, error: "ID menu tidak valid." },
        { status: 400 },
      );
    }

    const existing = await db.query<MenuDbRow>(
      `SELECT id, name, category, price, description, image_url, is_best_seller, created_at, updated_at
       FROM menus WHERE id = $1`,
      [id],
    );

    if (existing.rows.length === 0) {
      return NextResponse.json(
        { success: false, error: "Menu tidak ditemukan." },
        { status: 404 },
      );
    }

    const current = existing.rows[0];
    const body = await request.json();

    const name =
      typeof body?.name === "string" ? body.name.trim() : current.name;
    const category =
      typeof body?.category === "string"
        ? body.category.trim()
        : current.category;
    const rawPrice =
      body?.price !== undefined ? Number(body.price) : Number(current.price);
    const description =
      typeof body?.description === "string"
        ? body.description.trim()
        : (current.description ?? "");
    const imageUrl =
      typeof body?.imageUrl === "string"
        ? body.imageUrl.trim()
        : typeof body?.image_url === "string"
          ? body.image_url.trim()
          : (current.image_url ?? "");
    const isBestSeller =
      body?.isBestSeller !== undefined
        ? Boolean(body.isBestSeller)
        : body?.is_best_seller !== undefined
          ? Boolean(body.is_best_seller)
          : Boolean(current.is_best_seller);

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

    const updated = await db.query<MenuDbRow>(
      `UPDATE menus
       SET name = $1,
           category = $2,
           price = $3,
           description = $4,
           image_url = $5,
           is_best_seller = $6
       WHERE id = $7
       RETURNING id, name, category, price, description, image_url, is_best_seller, created_at, updated_at`,
      [
        name,
        category,
        rawPrice,
        description || null,
        imageUrl || null,
        isBestSeller,
        id,
      ],
    );

    return NextResponse.json(
      {
        success: true,
        message: "Menu berhasil diperbarui.",
        data: mapMenuRow(updated.rows[0]),
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("PUT /api/menus/[id] error:", error);
    return NextResponse.json(
      { success: false, error: "Gagal memperbarui menu." },
      { status: 500 },
    );
  }
}

export async function DELETE(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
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

    const { id: rawId } = await context.params;
    const id = parseId(rawId);
    if (!id) {
      return NextResponse.json(
        { success: false, error: "ID menu tidak valid." },
        { status: 400 },
      );
    }

    const deleted = await db.query<{ id: number }>(
      "DELETE FROM menus WHERE id = $1 RETURNING id",
      [id],
    );

    if (deleted.rows.length === 0) {
      return NextResponse.json(
        { success: false, error: "Menu tidak ditemukan." },
        { status: 404 },
      );
    }

    return NextResponse.json(
      { success: true, message: "Menu berhasil dihapus." },
      { status: 200 },
    );
  } catch (error) {
    console.error("DELETE /api/menus/[id] error:", error);
    return NextResponse.json(
      { success: false, error: "Gagal menghapus menu." },
      { status: 500 },
    );
  }
}
