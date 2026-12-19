import "server-only";
import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { ADMIN_SESSION_COOKIE_NAME } from "@/lib/admin-cookie-name";
import { verifyAdminSession } from "@/lib/admin-session";
import { isDbConfigured } from "@/lib/db";

/** Renvoie une réponse d'erreur si la requête admin n'est pas autorisée, sinon null. */
export function guardAdmin(): NextResponse | null {
  const token = cookies().get(ADMIN_SESSION_COOKIE_NAME)?.value;
  if (!verifyAdminSession(token)) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  if (!isDbConfigured()) {
    return NextResponse.json({ error: "server_config" }, { status: 503 });
  }
  return null;
}

/** Rafraîchit les pages publiques qui affichent le portfolio. */
export function revalidatePortfolio() {
  revalidatePath("/");
  revalidatePath("/portfolio");
}
