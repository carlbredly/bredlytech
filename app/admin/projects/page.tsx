import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { AlertTriangle } from "lucide-react";
import { ADMIN_SESSION_COOKIE_NAME } from "@/lib/admin-cookie-name";
import { verifyAdminSession } from "@/lib/admin-session";
import { listAllProjects, type PortfolioProjectRow } from "@/lib/portfolio";
import AdminShell from "../_components/AdminShell";
import ProjectsManager from "./ProjectsManager";

export const dynamic = "force-dynamic";

export default async function AdminProjectsPage() {
  const token = cookies().get(ADMIN_SESSION_COOKIE_NAME)?.value;
  if (!verifyAdminSession(token)) {
    redirect("/admin/login");
  }

  let rows: PortfolioProjectRow[] | null = null;
  let error: string | null = null;
  try {
    rows = await listAllProjects();
  } catch (err) {
    error = err instanceof Error ? err.message : "list_failed";
  }

  return (
    <AdminShell
      title="Portfolio"
      description="Ajoutez, modifiez, réordonnez et publiez les projets affichés sur le site"
    >
      {rows ? (
        <ProjectsManager initialRows={rows} />
      ) : (
        <div className="flex gap-4 rounded-xl border border-amber-500/30 bg-amber-500/5 p-6">
          <AlertTriangle className="mt-0.5 shrink-0 text-amber-400" size={20} />
          <div className="font-sans text-sm text-muted">
            {error === "table_missing" ? (
              <>
                <p className="mb-1 font-medium text-snow">La table du portfolio n’existe pas encore</p>
                <p>
                  Lancez <code className="text-[11px] text-accent">npm run db:setup</code> sur votre machine
                  (avec <code className="text-[11px] text-accent">DATABASE_URL</code> dans <code className="text-dim">.env.local</code>).
                  Le script crée les tables et importe automatiquement les projets actuels du site.
                </p>
              </>
            ) : error === "db_not_configured" ? (
              <>
                <p className="mb-1 font-medium text-snow">La base de données n’est pas configurée</p>
                <p>
                  Ajoutez <code className="text-[11px] text-accent">DATABASE_URL</code> (Neon) aux variables
                  d’environnement.
                </p>
              </>
            ) : (
              <>
                <p className="mb-1 font-medium text-snow">Impossible de charger les projets</p>
                <p>Vérifiez la table <code className="text-accent">portfolio_projects</code> et la variable DATABASE_URL.</p>
              </>
            )}
            <p className="mt-3 text-dim">
              En attendant, le site public affiche la liste de projets intégrée au code.
            </p>
          </div>
        </div>
      )}
    </AdminShell>
  );
}
