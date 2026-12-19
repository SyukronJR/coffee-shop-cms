// src/app/api/company-profile/route.ts
import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { getAdminSession } from "@/lib/auth";

interface CompanyProfileDbRow {
  id: number;
  history_text: string;
  vision_text: string;
  mission_list: unknown;
  owner_name: string | null;
  owner_quote: string | null;
  owner_image_url: string | null;
  address: string | null;
  phone_number: string | null;
  contact_email: string | null;
  google_maps_embed_url: string | null;
  google_maps_direct_url: string | null;
  operational_hours: string | null;
  updated_at: string;
}

function normalizeMissionList(raw: unknown): string[] {
  if (Array.isArray(raw)) {
    return raw
      .map((item) => (typeof item === "string" ? item.trim() : ""))
      .filter(Boolean);
  }
  if (typeof raw === "string") {
    try {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed
          .map((item) => (typeof item === "string" ? item.trim() : ""))
          .filter(Boolean);
      }
    } catch {
      return raw
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean);
    }
  }
  return [];
}

function mapCompanyProfileRow(row: CompanyProfileDbRow) {
  return {
    id: row.id,
    historyText: row.history_text,
    visionText: row.vision_text,
    missionList: normalizeMissionList(row.mission_list),
    ownerName: row.owner_name ?? "",
    ownerQuote: row.owner_quote ?? "",
    ownerImageUrl: row.owner_image_url ?? "",
    address: row.address ?? "",
    phoneNumber: row.phone_number ?? "",
    contactEmail: row.contact_email ?? "",
    googleMapsEmbedUrl: row.google_maps_embed_url ?? "",
    googleMapsDirectUrl: row.google_maps_direct_url ?? "",
    operationalHours: row.operational_hours ?? "",
    updatedAt: row.updated_at,
  };
}

export async function GET() {
  try {
    const result = await db.query<CompanyProfileDbRow>(
      `SELECT id, history_text, vision_text, mission_list, owner_name, owner_quote,
              owner_image_url, address, phone_number, contact_email,
              google_maps_embed_url, google_maps_direct_url,
              operational_hours, updated_at
       FROM company_profiles
       ORDER BY id ASC
       LIMIT 1`,
    );

    if (result.rows.length === 0) {
      return NextResponse.json({ success: true, data: null }, { status: 200 });
    }

    return NextResponse.json(
      { success: true, data: mapCompanyProfileRow(result.rows[0]) },
      { status: 200 },
    );
  } catch (error) {
    console.error("GET /api/company-profile error:", error);
    return NextResponse.json(
      { success: false, error: "Gagal memuat profil perusahaan." },
      { status: 500 },
    );
  }
}

export async function PUT(request: NextRequest) {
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

    const existingResult = await db.query<CompanyProfileDbRow>(
      `SELECT id, history_text, vision_text, mission_list, owner_name, owner_quote,
              owner_image_url, address, phone_number, contact_email,
              google_maps_embed_url, google_maps_direct_url,
              operational_hours, updated_at
       FROM company_profiles
       ORDER BY id ASC
       LIMIT 1`,
    );
    const current = existingResult.rows[0];

    const historyText =
      typeof body?.historyText === "string"
        ? body.historyText.trim()
        : typeof body?.history_text === "string"
          ? body.history_text.trim()
          : (current?.history_text ?? "");

    const visionText =
      typeof body?.visionText === "string"
        ? body.visionText.trim()
        : typeof body?.vision_text === "string"
          ? body.vision_text.trim()
          : (current?.vision_text ?? "");

    const rawMissions =
      body?.missionList !== undefined
        ? body.missionList
        : body?.mission_list !== undefined
          ? body.mission_list
          : (current?.mission_list ?? []);
    const missionList = normalizeMissionList(rawMissions);

    const ownerName =
      typeof body?.ownerName === "string"
        ? body.ownerName.trim()
        : typeof body?.owner_name === "string"
          ? body.owner_name.trim()
          : (current?.owner_name ?? "");

    const ownerQuote =
      typeof body?.ownerQuote === "string"
        ? body.ownerQuote.trim()
        : typeof body?.owner_quote === "string"
          ? body.owner_quote.trim()
          : (current?.owner_quote ?? "");

    const ownerImageUrl =
      typeof body?.ownerImageUrl === "string"
        ? body.ownerImageUrl.trim()
        : typeof body?.owner_image_url === "string"
          ? body.owner_image_url.trim()
          : (current?.owner_image_url ?? "");

    const address =
      typeof body?.address === "string"
        ? body.address.trim()
        : (current?.address ?? "");

    const phoneNumber =
      typeof body?.phoneNumber === "string"
        ? body.phoneNumber.trim()
        : typeof body?.phone_number === "string"
          ? body.phone_number.trim()
          : (current?.phone_number ?? "");

    const contactEmail =
      typeof body?.contactEmail === "string"
        ? body.contactEmail.trim()
        : typeof body?.contact_email === "string"
          ? body.contact_email.trim()
          : (current?.contact_email ?? "");

    const googleMapsEmbedUrl =
      typeof body?.googleMapsEmbedUrl === "string"
        ? body.googleMapsEmbedUrl.trim()
        : typeof body?.google_maps_embed_url === "string"
          ? body.google_maps_embed_url.trim()
          : (current?.google_maps_embed_url ?? "");

    const googleMapsDirectUrl =
      typeof body?.googleMapsDirectUrl === "string"
        ? body.googleMapsDirectUrl.trim()
        : typeof body?.google_maps_direct_url === "string"
          ? body.google_maps_direct_url.trim()
          : (current?.google_maps_direct_url ?? "");

    const operationalHours =
      typeof body?.operationalHours === "string"
        ? body.operationalHours.trim()
        : typeof body?.operational_hours === "string"
          ? body.operational_hours.trim()
          : (current?.operational_hours ?? "");

    if (!historyText || !visionText) {
      return NextResponse.json(
        { success: false, error: "Sejarah dan visi kedai wajib diisi." },
        { status: 400 },
      );
    }

    let savedRow: CompanyProfileDbRow;

    if (current) {
      const updated = await db.query<CompanyProfileDbRow>(
        `UPDATE company_profiles
         SET history_text = $1,
             vision_text = $2,
             mission_list = $3::jsonb,
             owner_name = $4,
             owner_quote = $5,
             owner_image_url = $6,
             address = $7,
             phone_number = $8,
             contact_email = $9,
             google_maps_embed_url = $10,
             google_maps_direct_url = $11,
             operational_hours = $12
         WHERE id = $13
         RETURNING id, history_text, vision_text, mission_list, owner_name, owner_quote,
                   owner_image_url, address, phone_number, contact_email,
                   google_maps_embed_url, google_maps_direct_url,
                   operational_hours, updated_at`,
        [
          historyText,
          visionText,
          JSON.stringify(missionList),
          ownerName || null,
          ownerQuote || null,
          ownerImageUrl || null,
          address || null,
          phoneNumber || null,
          contactEmail || null,
          googleMapsEmbedUrl || null,
          googleMapsDirectUrl || null,
          operationalHours || null,
          current.id,
        ],
      );
      savedRow = updated.rows[0];
    } else {
      const inserted = await db.query<CompanyProfileDbRow>(
        `INSERT INTO company_profiles (
           history_text, vision_text, mission_list, owner_name, owner_quote,
           owner_image_url, address, phone_number, contact_email,
           google_maps_embed_url, google_maps_direct_url, operational_hours
         )
         VALUES ($1, $2, $3::jsonb, $4, $5, $6, $7, $8, $9, $10, $11, $12)
         RETURNING id, history_text, vision_text, mission_list, owner_name, owner_quote,
                   owner_image_url, address, phone_number, contact_email,
                   google_maps_embed_url, google_maps_direct_url,
                   operational_hours, updated_at`,
        [
          historyText,
          visionText,
          JSON.stringify(missionList),
          ownerName || null,
          ownerQuote || null,
          ownerImageUrl || null,
          address || null,
          phoneNumber || null,
          contactEmail || null,
          googleMapsEmbedUrl || null,
          googleMapsDirectUrl || null,
          operationalHours || null,
        ],
      );
      savedRow = inserted.rows[0];
    }

    revalidatePath("/");
    revalidatePath("/about");
    revalidatePath("/contact");
    revalidatePath("/admin");

    return NextResponse.json(
      {
        success: true,
        message: "Profil kedai berhasil diperbarui.",
        data: mapCompanyProfileRow(savedRow),
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("PUT /api/company-profile error:", error);
    return NextResponse.json(
      { success: false, error: "Gagal memperbarui profil perusahaan." },
      { status: 500 },
    );
  }
}