// src/types/index.ts

export type MenuCategory = "kopi_hitam" | "kopi_susu" | "non_kopi";

export type MenuFilterOption = "all" | MenuCategory;

export const MENU_CATEGORY_LABELS: Record<MenuFilterOption, string> = {
  all: "Semua Varian",
  kopi_hitam: "Kopi Hitam",
  kopi_susu: "Kopi Susu",
  non_kopi: "Non Kopi",
};

export interface MenuItem {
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

export interface MenuFormPayload {
  name: string;
  category: MenuCategory;
  price: number;
  description: string;
  image_url: string;
  is_best_seller: boolean;
}

export interface CompanyProfile {
  id: number;
  history_text: string;
  vision_text: string;
  mission_list: string[];
  owner_name: string | null;
  owner_quote: string | null;
  owner_image_url: string | null;
  address: string | null;
  google_maps_embed_url: string | null;
  google_maps_direct_url: string | null;
  operational_hours: string | null;
  updated_at: string;
}

export type CompanyProfilePayload = Omit<CompanyProfile, "id" | "updated_at">;

export interface SocialMedia {
  id: number;
  platform_name: string;
  handle_label: string;
  url: string;
  is_active: boolean;
  created_at: string;
}

export type SocialMediaPayload = Omit<SocialMedia, "id" | "created_at">;

export interface AdminUser {
  id: number;
  name: string;
  email: string;
  created_at: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data?: T;
  error?: string;
}
