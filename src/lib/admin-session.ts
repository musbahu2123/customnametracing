// src/lib/admin-session.ts
import "server-only";
import { getIronSession } from "iron-session";
import { cookies } from "next/headers";

export interface AdminSession {
  isAdmin: boolean;
  email: string;
}

export async function getAdminSession() {
  const cookieStore = await cookies();

  return getIronSession<AdminSession>(cookieStore, {
    cookieName: "cnt_admin_session",
    password: process.env.ADMIN_SESSION_SECRET!,
    cookieOptions: {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 60 * 60, // 1 hour
    },
  });
}

export async function verifyAdminSession(): Promise<{
  isAdmin: boolean;
  email?: string;
}> {
  try {
    const session = await getAdminSession();
    return { isAdmin: session.isAdmin === true, email: session.email };
  } catch {
    return { isAdmin: false };
  }
}