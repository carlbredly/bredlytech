import { NextResponse } from "next/server";
import { guardAdmin, revalidatePortfolio } from "@/lib/admin-api";
import { isValidId, reorderProjects } from "@/lib/portfolio";

export async function POST(request: Request) {
  const denied = guardAdmin();
  if (denied) return denied;

  const body = (await request.json().catch(() => null)) as { ids?: unknown } | null;
  const ids = Array.isArray(body?.ids) ? body.ids : null;
  if (!ids || ids.length > 500 || !ids.every((id) => typeof id === "string" && isValidId(id))) {
    return NextResponse.json({ error: "invalid_body" }, { status: 400 });
  }

  const result = await reorderProjects(ids as string[]);
  if (!result.ok) return NextResponse.json({ error: result.error }, { status: 503 });

  revalidatePortfolio();
  return NextResponse.json({ ok: true });
}
