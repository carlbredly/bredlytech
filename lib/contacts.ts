import "server-only";
import { getSql, isDbConfigured } from "@/lib/db";

export interface ContactSubmissionRow {
  id: string;
  created_at: string;
  name: string;
  email: string;
  company: string;
  project_type: string;
  message: string;
}

export async function insertContactSubmission(input: {
  name: string;
  email: string;
  company: string;
  projectType: string;
  message: string;
}): Promise<{ ok: true } | { ok: false; error: string }> {
  if (!isDbConfigured()) {
    console.error(
      "[contact] Base non configurée : définir DATABASE_URL (Neon) dans .env.local et sur Vercel."
    );
    return { ok: false, error: "server_config" };
  }
  try {
    await getSql()`
      insert into contact_submissions (name, email, company, project_type, message)
      values (${input.name}, ${input.email}, ${input.company}, ${input.projectType}, ${input.message})
    `;
    return { ok: true };
  } catch (err) {
    console.error("[contact] insert error", err instanceof Error ? err.message : err);
    return { ok: false, error: "save_failed" };
  }
}

export async function listContactSubmissions(): Promise<ContactSubmissionRow[]> {
  if (!isDbConfigured()) {
    throw new Error("db_not_configured");
  }
  try {
    const rows = await getSql()`
      select id, created_at, name, email, company, project_type, message
      from contact_submissions
      order by created_at desc
      limit 500
    `;
    return rows.map((r) => ({
      ...(r as ContactSubmissionRow),
      created_at: new Date(r.created_at as string).toISOString(),
    }));
  } catch (err) {
    console.error("[contact] list error", err instanceof Error ? err.message : err);
    throw new Error("Impossible de charger les messages.");
  }
}

const UUID_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export async function deleteContactSubmission(
  id: string
): Promise<
  { ok: true } | { ok: false; error: "invalid_id" | "server_config" | "delete_failed" }
> {
  const trimmed = id.trim();
  if (!UUID_RE.test(trimmed)) {
    return { ok: false, error: "invalid_id" };
  }
  if (!isDbConfigured()) {
    return { ok: false, error: "server_config" };
  }
  try {
    await getSql()`delete from contact_submissions where id = ${trimmed}`;
    return { ok: true };
  } catch (err) {
    console.error("[contact] delete error", err instanceof Error ? err.message : err);
    return { ok: false, error: "delete_failed" };
  }
}
