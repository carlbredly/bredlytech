import "server-only";
import { neon, type NeonQueryFunction } from "@neondatabase/serverless";

let client: NeonQueryFunction<false, false> | null = null;

/** True si DATABASE_URL (Neon) est défini. */
export function isDbConfigured(): boolean {
  return !!process.env.DATABASE_URL?.trim();
}

/** Client SQL Neon (HTTP, adapté au serverless). Serveur uniquement. */
export function getSql(): NeonQueryFunction<false, false> {
  const url = process.env.DATABASE_URL?.trim();
  if (!url) throw new Error("db_not_configured");
  if (!client) client = neon(url);
  return client;
}

/** Code Postgres "relation does not exist" → table pas encore créée. */
export function isMissingTableError(err: unknown): boolean {
  return (
    typeof err === "object" &&
    err !== null &&
    ((err as { code?: string }).code === "42P01" ||
      /does not exist/i.test(String((err as { message?: string }).message)))
  );
}
