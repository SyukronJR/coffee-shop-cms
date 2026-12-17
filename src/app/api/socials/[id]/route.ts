// src/app/api/socials/[id]/route.ts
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

function parseId(rawId: string): number | null {
  const id = Number(rawId);
  if (!Number.isInteger(id) || id <= 0) return null;
  return id;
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
        { success: false, error: "ID media sosial tidak valid." },
        { status: 400 },
      );
    }

    const existing = await db.query<SocialMediaDbRow>(
      `SELECT id, platform_name, handle_label, url, is_active, created_at, updated_at
       FROM social_medias WHERE id = $1`,
      [id],
    );

    if (existing.rows.length === 0) {
      return NextResponse.json(
        { success: false, error: "Data media sosial tidak ditemukan." },
        { status: 404 },
      );
    }

    const current = existing.rows[0];
    const body = await request.json();

    const platformName =
      typeof body?.platformName === "string"
        ? body.platformName.trim()
        : typeof body?.platform_name === "string"
          ? body.platform_name.trim()
          : current.platform_name;

    const handleLabel =
      typeof body?.handleLabel === "string"
        ? body.handleLabel.trim()
        : typeof body?.handle_label === "string"
          ? body.handle_label.trim()
          : current.handle_label;

    const url = typeof body?.url === "string" ? body.url.trim() : current.url;

    const isActive =
      body?.isActive !== undefined
        ? Boolean(body.isActive)
        : body?.is_active !== undefined
          ? Boolean(body.is_active)
          : Boolean(current.is_active);

    if (!platformName || !handleLabel || !url) {
      return NextResponse.json(
        {
          success: false,
          error: "Nama platform, label/handle, dan URL wajib diisi.",
        },
        { status: 400 },
      );
    }

    const updated = await db.query<SocialMediaDbRow>(
      `UPDATE social_medias
       SET platform_name = $1,
           handle_label = $2,
           url = $3,
           is_active = $4
       WHERE id = $5
       RETURNING id, platform_name, handle_label, url, is_active, created_at, updated_at`,
      [platformName, handleLabel, url, isActive, id],
    );

    return NextResponse.json(
      {
        success: true,
        message: "Media sosial berhasil diperbarui.",
        data: mapSocialRow(updated.rows[0]),
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("PUT /api/socials/[id] error:", error);
    return NextResponse.json(
      { success: false, error: "Gagal memperbarui media sosial." },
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
        { success: false, error: "ID media sosial tidak valid." },
        { status: 400 },
      );
    }

    const deleted = await db.query<{ id: number }>(
      "DELETE FROM social_medias WHERE id = $1 RETURNING id",
      [id],
    );

    if (deleted.rows.length === 0) {
      return NextResponse.json(
        { success: false, error: "Data media sosial tidak ditemukan." },
        { status: 404 },
      );
    }

    return NextResponse.json(
      { success: true, message: "Media sosial berhasil dihapus." },
      { status: 200 },
    );
  } catch (error) {
    console.error("DELETE /api/socials/[id] error:", error);
    return NextResponse.json(
      { success: false, error: "Gagal menghapus media sosial." },
      { status: 500 },
    );
  }
}
