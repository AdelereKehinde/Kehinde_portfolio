"use server";

import bcrypt from "bcryptjs";
import { getSql } from "@/app/lib/db";

export async function loginAdmin(email: string, password: string): Promise<boolean> {
  const sql = getSql();
  if (!sql) {
    console.error("[adminAuth] DATABASE_URL not configured");
    return false;
  }

  try {
    const rows = await sql`
      SELECT password_hash FROM admin_users WHERE email = ${email}
    ` as unknown as { password_hash: string }[];

    if (rows.length === 0) {
      console.error("[adminAuth] No admin found for email:", email);
      return false;
    }

    const match = bcrypt.compareSync(password, rows[0].password_hash);
    if (!match) {
      console.error("[adminAuth] Password mismatch for email:", email);
    }
    return match;
  } catch (err) {
    console.error("[adminAuth] DB error:", err);
    return false;
  }
}
