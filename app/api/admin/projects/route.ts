import { NextResponse } from "next/server";
import { guardAdmin, revalidatePortfolio } from "@/lib/admin-api";
import { createProject, parseProjectInput } from "@/lib/portfolio";

export async function POST(request: Request) {
  const denied = guardAdmin();
  if (denied) return denied;

  const parsed = parseProjectInput(await request.json().catch(() => null));
  if (!parsed.ok) return NextResponse.json({ error: parsed.error }, { status: 400 });

  const result = await createProject(parsed.value);
  if (!result.ok) return NextResponse.json({ error: result.error }, { status: 503 });

  revalidatePortfolio();
  return NextResponse.json({ ok: true, project: result.project }, { status: 201 });
}
