import { cookies } from "next/headers";
import Link from "next/link";
import { redirect } from "next/navigation";
import { AlertTriangle, Settings } from "lucide-react";
import { ADMIN_SESSION_COOKIE_NAME } from "@/lib/admin-cookie-name";
import { verifyAdminSession } from "@/lib/admin-session";
import { listContactSubmissions, type ContactSubmissionRow } from "@/lib/contacts";
import AdminShell from "../_components/AdminShell";
import StatsCards from "./StatsCards";
import ContactsTable from "./ContactsTable";

export const dynamic = "force-dynamic";

export default async function AdminContactsPage() {
  const token = cookies().get(ADMIN_SESSION_COOKIE_NAME)?.value;
  if (!verifyAdminSession(token)) {
    redirect("/admin/login");
  }

  let rows: ContactSubmissionRow[];
  try {
    rows = await listContactSubmissions();
  } catch (err) {
    const missingEnv =
      err instanceof Error && err.message === "db_not_configured";
    return (
      <AdminShell title="Messages" description="Demandes reçues via le formulaire de contact">
        <div className="flex gap-4 rounded-xl border border-amber-500/30 bg-amber-500/5 p-6">
          <AlertTriangle className="mt-0.5 shrink-0 text-amber-400" size={20} />
          <div className="font-sans text-sm text-muted">
            <p className="mb-1 font-medium text-snow">
              {missingEnv ? "La base de données n’est pas configurée" : "Impossible de charger les messages"}
            </p>
            {missingEnv ? (
              <p>
                Sur <strong className="text-snow">Vercel</strong> : Project → Settings →
                Environment Variables → ajoutez{" "}
                <code className="text-[11px] text-accent">DATABASE_URL</code> (Neon){" "}
                (comme dans <code className="text-dim">.env.local</code>), puis redéployez.
              </p>
            ) : (
              <p>
                Vérifiez la variable <code className="text-accent">DATABASE_URL</code>. Si la table{" "}
                <code className="text-accent">contact_submissions</code> manque, lancez{" "}
                <code className="text-accent">npm run db:setup</code>.
              </p>
            )}
          </div>
        </div>
      </AdminShell>
    );
  }

  return (
    <AdminShell
      title="Messages"
      description="Demandes reçues via le formulaire de contact"
      actions={
        <Link
          href="/admin/settings"
          className="inline-flex h-9 items-center gap-2 rounded-lg border border-edge bg-surface px-3 font-sans text-sm text-muted hover:text-snow"
        >
          <Settings size={15} />
          Notifications
        </Link>
      }
    >
      <StatsCards rows={rows} />
      <ContactsTable rows={rows} />
    </AdminShell>
  );
}
