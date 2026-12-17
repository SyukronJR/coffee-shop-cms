// src/app/api/socials/route.ts
import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getAdminSession } from "@/lib/auth";

interface SocialMediaDbRow {
  id: number;
  platform_name: string;
  handle_label: string;
  url: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

function mapSocialRow(row: SocialMediaDbRow) {
  return {
    id: row.id,
    platformName: row.platform_name,
    handleLabel: row.handle_label,
    url: row.url,
    isActive: Boolean(row.is_active),
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const activeOnly = searchParams.get("activeOnly")?.trim() === "true";

    const query = activeOnly
      ? `SELECT id, platform_name, handle_label, url, is_active, created_at, updated_at
         FROM social_medias
         WHERE is_active = TRUE
         ORDER BY id ASC`
      : `SELECT id, platform_name, handle_label, url, is_active, created_at, updated_at
         FROM social_medias
         ORDER BY id ASC`;

    const result = await db.query<SocialMediaDbRow>(query);
    return NextResponse.json(
      { success: true, data: result.rows.map(mapSocialRow) },
      { status: 200 },
    );
  } catch (error) {
    console.error("GET /api/socials error:", error);
    return NextResponse.json(
      { success: false, error: "Gagal memuat daftar media sosial." },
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
    const platformName =
      typeof body?.platformName === "string"
        ? body.platformName.trim()
        : typeof body?.platform_name === "string"
          ? body.platform_name.trim()
          : "";
    const handleLabel =
      typeof body?.handleLabel === "string"
        ? body.handleLabel.trim()
        : typeof body?.handle_label === "string"
          ? body.handle_label.trim()
          : "";
    const url = typeof body?.url === "string" ? body.url.trim() : "";
    const isActive = Boolean(body?.isActive ?? body?.is_active ?? true);

    if (!platformName || !handleLabel || !url) {
      return NextResponse.json(
        {
          success: false,
          error: "Nama platform, label/handle, dan URL wajib diisi.",
        },
        { status: 400 },
      );
    }

    const inserted = await db.query<SocialMediaDbRow>(
      `INSERT INTO social_medias (platform_name, handle_label, url, is_active)
       VALUES ($1, $2, $3, $4)
       RETURNING id, platform_name, handle_label, url, is_active, created_at, updated_at`,
      [platformName, handleLabel, url, isActive],
    );

    return NextResponse.json(
      {
        success: true,
        message: "Media sosial berhasil ditambahkan.",
        data: mapSocialRow(inserted.rows[0]),
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("POST /api/socials error:", error);
    return NextResponse.json(
      { success: false, error: "Gagal menambahkan media sosial." },
      { status: 500 },
    );
  }
}
