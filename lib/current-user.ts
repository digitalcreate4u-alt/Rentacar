import "server-only";
import { cookies } from "next/headers";
import { getUserFromToken, SESSION_COOKIE } from "@/lib/auth";
import type { SafeUser } from "@/lib/types";

export async function getCurrentUser(): Promise<SafeUser | null> {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  return getUserFromToken(token);
}