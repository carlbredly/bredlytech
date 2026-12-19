import { NextResponse } from "next/server";
import { guardAdmin, revalidatePortfolio } from "@/lib/admin-api";
import {
  deleteProject,
  isValidId,
  parseProjectInput,
  updateProject,
  type PortfolioProjectInput,
} from "@/lib/portfolio";

type Ctx = { params: { id: string } };

/**
 * PATCH : soit un objet projet complet (formulaire), soit un simple
 * { published } / { featured } pour les bascules rapides.
 */
export async function PATCH(request: Request, { params }: Ctx) {
  const denied = guardAdmin();
  if (denied) return denied;
  if (!isValidId(params.id)) return NextResponse.json({ error: "invalid_id" }, { status: 400 });

  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body) return NextResponse.json({ error: "invalid_body" }, { status: 400 });

  let patch: Partial<PortfolioProjectInput>;
  if ("title" in body) {
    const parsed = parseProjectInput(body);
    if (!parsed.ok) return NextResponse.json({ error: parsed.error }, { status: 400 });
    patch = parsed.value;
  } else {
    patch = {};
    if (typeof body.published === "boolean") patch.published = body.published;
    if (typeof body.featured === "boolean") patch.featured = body.featured;
    if (Object.keys(patch).length === 0) {
      return NextResponse.json({ error: "invalid_body" }, { status: 400 });
    }
  }

  const result = await updateProject(params.id, patch);
  if (!result.ok) return NextResponse.json({ error: result.error }, { status: 503 });

  revalidatePortfolio();
  return NextResponse.json({ ok: true, project: result.project });
}

export async function DELETE(_request: Request, { params }: Ctx) {
  const denied = guardAdmin();
  if (denied) return denied;
  if (!isValidId(params.id)) return NextResponse.json({ error: "invalid_id" }, { status: 400 });

  const result = await deleteProject(params.id);
  if (!result.ok) return NextResponse.json({ error: result.error }, { status: 503 });

  revalidatePortfolio();
  return NextResponse.json({ ok: true });
}
