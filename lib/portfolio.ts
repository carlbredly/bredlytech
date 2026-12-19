import "server-only";
import { getSql, isDbConfigured, isMissingTableError } from "@/lib/db";
import {
  projects as staticProjects,
  PROJECT_CATEGORIES,
  type Project,
  type ProjectCategory,
} from "@/lib/projects";

export interface PortfolioProjectRow {
  id: string;
  created_at: string;
  updated_at: string;
  title: string;
  description: string;
  tags: string[];
  category: ProjectCategory;
  href: string;
  image: string;
  image_alt: string;
  featured: boolean;
  published: boolean;
  sort_order: number;
}

export type PortfolioProjectInput = Pick<
  PortfolioProjectRow,
  | "title"
  | "description"
  | "tags"
  | "category"
  | "href"
  | "image"
  | "image_alt"
  | "featured"
  | "published"
>;

const UUID_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function isValidId(id: string) {
  return UUID_RE.test(id.trim());
}

function rowToProject(r: PortfolioProjectRow): Project {
  return {
    title: r.title,
    description: r.description,
    tags: r.tags ?? [],
    category: r.category,
    href: r.href,
    image: r.image || undefined,
    imageAlt: r.image_alt || r.title,
    featured: r.featured,
  };
}

function normalizeRow(r: Record<string, unknown>): PortfolioProjectRow {
  const iso = (v: unknown) => (v instanceof Date ? v : new Date(String(v))).toISOString();
  return {
    ...(r as unknown as PortfolioProjectRow),
    tags: (r.tags as string[] | null) ?? [],
    created_at: iso(r.created_at),
    updated_at: iso(r.updated_at),
  };
}

/**
 * Projets publiés pour le site public.
 * Retombe sur la liste statique de lib/projects.ts si la base n'est pas
 * configurée ou inaccessible.
 */
export async function getPublishedProjects(): Promise<Project[]> {
  if (!isDbConfigured()) return staticProjects;
  try {
    const rows = await getSql()`
      select * from portfolio_projects
      where published = true
      order by sort_order asc, created_at asc
    `;
    return rows.map((r) => rowToProject(normalizeRow(r)));
  } catch (err) {
    console.error("[portfolio] list error", err instanceof Error ? err.message : err);
    return staticProjects;
  }
}

export async function getFeaturedProjects(): Promise<Project[]> {
  return (await getPublishedProjects()).filter((p) => p.featured);
}

/** Tous les projets (admin). Lève une erreur si la table est inaccessible. */
export async function listAllProjects(): Promise<PortfolioProjectRow[]> {
  if (!isDbConfigured()) throw new Error("db_not_configured");
  try {
    const rows = await getSql()`
      select * from portfolio_projects
      order by sort_order asc, created_at asc
    `;
    return rows.map(normalizeRow);
  } catch (err) {
    console.error("[portfolio] admin list error", err instanceof Error ? err.message : err);
    throw new Error(isMissingTableError(err) ? "table_missing" : "list_failed");
  }
}

/** Valide et normalise un corps JSON reçu par l'API. */
export function parseProjectInput(
  body: unknown
): { ok: true; value: PortfolioProjectInput } | { ok: false; error: string } {
  if (!body || typeof body !== "object") return { ok: false, error: "invalid_body" };
  const b = body as Record<string, unknown>;
  const str = (v: unknown, max: number) =>
    typeof v === "string" ? v.trim().slice(0, max) : "";

  const title = str(b.title, 120);
  if (!title) return { ok: false, error: "title_required" };

  const category = str(b.category, 20) as ProjectCategory;
  if (!PROJECT_CATEGORIES.includes(category)) return { ok: false, error: "invalid_category" };

  const rawTags = Array.isArray(b.tags)
    ? b.tags
    : typeof b.tags === "string"
      ? b.tags.split(",")
      : [];
  const tags = Array.from(
    new Set(
      rawTags
        .filter((t): t is string => typeof t === "string")
        .map((t) => t.trim().slice(0, 40))
        .filter(Boolean)
    )
  ).slice(0, 12);

  const href = str(b.href, 500);
  const image = str(b.image, 1000);
  for (const url of [href, image]) {
    if (url && !/^(https?:\/\/|\/)/i.test(url) && !/^[\w-]+(\.[\w-]+)+/.test(url)) {
      return { ok: false, error: "invalid_url" };
    }
  }

  return {
    ok: true,
    value: {
      title,
      description: str(b.description, 1000),
      tags,
      category,
      href,
      image,
      image_alt: str(b.image_alt, 200),
      featured: b.featured === true,
      published: b.published !== false,
    },
  };
}

export async function createProject(input: PortfolioProjectInput) {
  try {
    const rows = await getSql()`
      insert into portfolio_projects
        (title, description, tags, category, href, image, image_alt, featured, published, sort_order)
      values (
        ${input.title}, ${input.description}, ${input.tags}, ${input.category},
        ${input.href}, ${input.image}, ${input.image_alt}, ${input.featured}, ${input.published},
        (select coalesce(max(sort_order), -1) + 1 from portfolio_projects)
      )
      returning *
    `;
    return { ok: true as const, project: normalizeRow(rows[0]) };
  } catch (err) {
    console.error("[portfolio] create error", err instanceof Error ? err.message : err);
    return { ok: false as const, error: "save_failed" };
  }
}

/** Met à jour uniquement les champs fournis (les autres restent inchangés). */
export async function updateProject(id: string, patch: Partial<PortfolioProjectInput>) {
  const v = <K extends keyof PortfolioProjectInput>(k: K) => patch[k] ?? null;
  try {
    const rows = await getSql()`
      update portfolio_projects set
        title       = coalesce(${v("title")}, title),
        description = coalesce(${v("description")}, description),
        tags        = coalesce(${v("tags")}::text[], tags),
        category    = coalesce(${v("category")}, category),
        href        = coalesce(${v("href")}, href),
        image       = coalesce(${v("image")}, image),
        image_alt   = coalesce(${v("image_alt")}, image_alt),
        featured    = coalesce(${v("featured")}::boolean, featured),
        published   = coalesce(${v("published")}::boolean, published),
        updated_at  = now()
      where id = ${id}
      returning *
    `;
    if (rows.length === 0) return { ok: false as const, error: "not_found" };
    return { ok: true as const, project: normalizeRow(rows[0]) };
  } catch (err) {
    console.error("[portfolio] update error", err instanceof Error ? err.message : err);
    return { ok: false as const, error: "save_failed" };
  }
}

export async function deleteProject(id: string) {
  try {
    await getSql()`delete from portfolio_projects where id = ${id}`;
    return { ok: true as const };
  } catch (err) {
    console.error("[portfolio] delete error", err instanceof Error ? err.message : err);
    return { ok: false as const, error: "delete_failed" };
  }
}

/** Enregistre un nouvel ordre d'affichage (ids dans l'ordre voulu), en une requête. */
export async function reorderProjects(ids: string[]) {
  try {
    await getSql()`
      update portfolio_projects p
      set sort_order = o.ord - 1
      from unnest(${ids}::uuid[]) with ordinality as o(id, ord)
      where p.id = o.id
    `;
    return { ok: true as const };
  } catch (err) {
    console.error("[portfolio] reorder error", err instanceof Error ? err.message : err);
    return { ok: false as const, error: "save_failed" };
  }
}
