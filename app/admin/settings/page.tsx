import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { Database, Mail } from "lucide-react";
import { ADMIN_SESSION_COOKIE_NAME } from "@/lib/admin-cookie-name";
import { verifyAdminSession } from "@/lib/admin-session";
import { getEmailNotificationStatus } from "@/lib/contact-channels-status";
import { isDbConfigured } from "@/lib/db";
import AdminShell from "../_components/AdminShell";
import ContactChannelsBanner from "../contacts/ContactChannelsBanner";

export const dynamic = "force-dynamic";

function StatusPill({ ok, okLabel, koLabel }: { ok: boolean; okLabel: string; koLabel: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] ${
        ok
          ? "border-emerald-500/25 bg-emerald-500/5 text-emerald-400"
          : "border-amber-500/30 bg-amber-500/5 text-amber-400"
      }`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${ok ? "bg-emerald-400" : "bg-amber-400"}`} />
      {ok ? okLabel : koLabel}
    </span>
  );
}

export default function AdminSettingsPage() {
  const token = cookies().get(ADMIN_SESSION_COOKIE_NAME)?.value;
  if (!verifyAdminSession(token)) {
    redirect("/admin/login");
  }

  const email = getEmailNotificationStatus();
  const dbOk = isDbConfigured();

  return (
    <AdminShell title="Paramètres" description="État des intégrations du formulaire de contact">
      <div className="grid gap-4 md:grid-cols-2 mb-8">
        <div className="rounded-xl border border-edge bg-surface p-5 shadow-card">
          <div className="flex items-center justify-between">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent/10 text-accent">
              <Database size={16} />
            </span>
            <StatusPill ok={dbOk} okLabel="Connecté" koLabel="Non configuré" />
          </div>
          <p className="mt-4 font-display text-base font-semibold text-snow">Base de données</p>
          <p className="mt-1 font-sans text-sm text-muted">
            Neon (Postgres) — tables <code className="text-[11px] text-dim">contact_submissions</code>, <code className="text-[11px] text-dim">portfolio_projects</code>
          </p>
        </div>
        <div className="rounded-xl border border-edge bg-surface p-5 shadow-card">
          <div className="flex items-center justify-between">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent/10 text-accent">
              <Mail size={16} />
            </span>
            <StatusPill ok={email.enabled} okLabel="Actif" koLabel="Non configuré" />
          </div>
          <p className="mt-4 font-display text-base font-semibold text-snow">Notifications e-mail</p>
          <p className="mt-1 font-sans text-sm text-muted">
            Resend —{" "}
            {email.enabled
              ? `${email.recipientsMasked.length} destinataire${email.recipientsMasked.length > 1 ? "s" : ""}`
              : "aucun envoi"}
          </p>
        </div>
      </div>

      <h2 className="mb-3 font-display text-lg font-semibold text-snow">Détails e-mail</h2>
      <ContactChannelsBanner />
    </AdminShell>
  );
}
