// src/app/api/auth/login/route.ts
import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import {
  ADMIN_SESSION_COOKIE,
  createSessionToken,
  getSessionCookieOptions,
  hashPassword,
  verifyPassword,
} from "@/lib/auth";

interface DbUserRow {
  id: number;
  name: string;
  email: string;
  password_hash: string;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const email =
      typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
    const password = typeof body?.password === "string" ? body.password : "";

    if (!email || !password) {
      return NextResponse.json(
        { success: false, error: "Email dan password wajib diisi." },
        { status: 400 },
      );
    }

    const userResult = await db.query<DbUserRow>(
      "SELECT id, name, email, password_hash FROM users WHERE LOWER(email) = $1 LIMIT 1",
      [email],
    );

    let user = userResult.rows[0];

    // Jika belum ada user di database dan kredensial cocok dengan env admin awal, buat akun admin pertama
    if (!user) {
      const countResult = await db.query<{ count: string }>(
        "SELECT COUNT(*)::text AS count FROM users",
      );
      const totalUsers = Number(countResult.rows[0]?.count ?? "0");

      const envEmail = (process.env.ADMIN_EMAIL ?? "").trim().toLowerCase();
      const envPassword = process.env.ADMIN_PASSWORD ?? "";

      if (
        totalUsers === 0 &&
        envEmail &&
        envPassword &&
        email === envEmail &&
        password === envPassword
      ) {
        const created = await db.query<DbUserRow>(
          `INSERT INTO users (name, email, password_hash)
           VALUES ($1, $2, $3)
           RETURNING id, name, email, password_hash`,
          ["Admin Kopi Lembur", envEmail, hashPassword(envPassword)],
        );
        user = created.rows[0];
      }
    }

    if (!user || !verifyPassword(password, user.password_hash)) {
      return NextResponse.json(
        { success: false, error: "Email atau password tidak valid." },
        { status: 401 },
      );
    }

    const token = createSessionToken({
      userId: user.id,
      email: user.email,
      name: user.name,
    });

    const response = NextResponse.json(
      {
        success: true,
        message: "Login berhasil.",
        data: {
          id: user.id,
          name: user.name,
          email: user.email,
        },
      },
      { status: 200 },
    );

    response.cookies.set(
      ADMIN_SESSION_COOKIE,
      token,
      getSessionCookieOptions(),
    );
    return response;
  } catch (error) {
    console.error("POST /api/auth/login error:", error);
    return NextResponse.json(
      { success: false, error: "Terjadi kesalahan pada server saat login." },
      { status: 500 },
    );
  }
}
