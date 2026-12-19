// Crée les tables Neon (db/schema.sql) et importe les projets du portfolio
// depuis lib/projects.ts si la table est vide.
// Usage : npm run db:setup   (lit DATABASE_URL dans l'environnement ou .env.local)
import { readFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { neon } from "@neondatabase/serverless";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

function loadEnvLocal() {
  const file = join(root, ".env.local");
  if (!existsSync(file)) return;
  for (const line of readFileSync(file, "utf8").split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (!m || process.env[m[1]]) continue;
    process.env[m[1]] = m[2].replace(/^(['"])(.*)\1$/, "$2");
  }
}

loadEnvLocal();
const url = process.env.DATABASE_URL;
if (!url) {
  console.error("DATABASE_URL manquant (.env.local ou variables d'environnement).");
  process.exit(1);
}
const sql = neon(url);

const schema = readFileSync(join(root, "db", "schema.sql"), "utf8")
  .replace(/--.*$/gm, "")
  .split(";")
  .map((s) => s.trim())
  .filter(Boolean);

for (const statement of schema) await sql.query(statement);
console.log(`✓ Schéma appliqué (${schema.length} instructions)`);

const [{ count }] = await sql.query("select count(*)::int as count from portfolio_projects");
if (count > 0) {
  console.log(`• portfolio_projects contient déjà ${count} projet(s) : import ignoré`);
} else {
  const { projects } = await import("../lib/projects.ts");
  for (const [i, p] of projects.entries()) {
    await sql.query(
      `insert into portfolio_projects
         (title, description, tags, category, href, image, image_alt, featured, published, sort_order)
       values ($1, $2, $3, $4, $5, $6, $7, $8, true, $9)`,
      [p.title, p.description, p.tags, p.category, p.href, p.image ?? "", p.imageAlt ?? "", !!p.featured, i]
    );
  }
  console.log(`✓ ${projects.length} projets importés dans portfolio_projects`);
}
