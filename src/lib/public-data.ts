// src/lib/public-data.ts
import { db } from "@/lib/db";

export type MenuCategory = "kopi_hitam" | "kopi_susu" | "non_kopi";

export interface PublicMenuItem {
  id: number;
  name: string;
  category: MenuCategory;
  price: number;
  description: string;
  imageUrl: string;
  isBestSeller: boolean;
}

export interface PublicCompanyProfile {
  id: number;
  historyText: string;
  visionText: string;
  missionList: string[];
  ownerName: string;
  ownerQuote: string;
  ownerImageUrl: string;
  address: string;
  phoneNumber: string;
  contactEmail: string;
  googleMapsEmbedUrl: string;
  googleMapsDirectUrl: string;
  operationalHours: string;
}

export interface PublicSocialItem {
  id: number;
  platformName: string;
  handleLabel: string;
  url: string;
  isActive: boolean;
}

interface MenuRow {
  id: number;
  name: string;
  category: MenuCategory;
  price: number;
  description: string | null;
  image_url: string | null;
  is_best_seller: boolean;
}

interface ProfileRow {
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
}

interface SocialRow {
  id: number;
  platform_name: string;
  handle_label: string;
  url: string;
  is_active: boolean;
}

function parseMissions(raw: unknown): string[] {
  if (Array.isArray(raw)) {
    return raw.map((x) => String(x).trim()).filter(Boolean);
  }
  if (typeof raw === "string") {
    try {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed.map((x) => String(x).trim()).filter(Boolean);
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

export async function getPublicMenus(): Promise<PublicMenuItem[]> {
  const res = await db.query<MenuRow>(
    `SELECT id, name, category, price, description, image_url, is_best_seller
     FROM menus
     ORDER BY is_best_seller DESC, id ASC`,
  );

  return res.rows.map((row) => ({
    id: row.id,
    name: row.name,
    category: row.category,
    price: Number(row.price),
    description: row.description ?? "",
    imageUrl: row.image_url ?? "",
    isBestSeller: Boolean(row.is_best_seller),
  }));
}

export async function getPublicCompanyProfile(): Promise<PublicCompanyProfile | null> {
  const res = await db.query<ProfileRow>(
    `SELECT id, history_text, vision_text, mission_list, owner_name, owner_quote,
            owner_image_url, address, phone_number, contact_email,
            google_maps_embed_url, google_maps_direct_url, operational_hours
     FROM company_profiles
     ORDER BY id ASC
     LIMIT 1`,
  );

  const row = res.rows[0];
  if (!row) return null;

  return {
    id: row.id,
    historyText: row.history_text,
    visionText: row.vision_text,
    missionList: parseMissions(row.mission_list),
    ownerName: row.owner_name ?? "",
    ownerQuote: row.owner_quote ?? "",
    ownerImageUrl: row.owner_image_url ?? "",
    address: row.address ?? "",
    phoneNumber: row.phone_number ?? "",
    contactEmail: row.contact_email ?? "",
    googleMapsEmbedUrl: row.google_maps_embed_url ?? "",
    googleMapsDirectUrl: row.google_maps_direct_url ?? "",
    operationalHours: row.operational_hours ?? "",
  };
}

export async function getActiveSocials(): Promise<PublicSocialItem[]> {
  const res = await db.query<SocialRow>(
    `SELECT id, platform_name, handle_label, url, is_active
     FROM social_medias
     WHERE is_active = TRUE
     ORDER BY id ASC`,
  );

  return res.rows.map((row) => ({
    id: row.id,
    platformName: row.platform_name,
    handleLabel: row.handle_label,
    url: row.url,
    isActive: Boolean(row.is_active),
  }));
}