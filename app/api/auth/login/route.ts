import { NextRequest, NextResponse } from "next/server";
import { findUserByEmail } from "@/lib/db";
import { createSessionToken, sessionCookieOptions, toSafeUser, verifyPassword } from "@/lib/auth";
import { SESSION_COOKIE } from "@/lib/auth";

export async function POST(req: NextRequest) {
  let body: { email?: string; password?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const email = body.email?.trim().toLowerCase();
  const password = body.password;

  if (!email || !password) {
    return NextResponse.json({ error: "Email and password are required." }, { status: 400 });
  }

  const user = findUserByEmail(email);
  if (!user || !verifyPassword(password, user.passwordHash)) {
    return NextResponse.json({ error: "Invalid email or password." }, { status: 401 });
  }

  const token = createSessionToken(user.id);
  const res = NextResponse.json({ user: toSafeUser(user), message: "Welcome back!" });
  res.cookies.set(SESSION_COOKIE, token, sessionCookieOptions());
  return res;
}