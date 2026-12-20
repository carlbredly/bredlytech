import Image from "next/image";
import Link from "next/link";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { BarChart3, Inbox, ShieldCheck } from "lucide-react";
import { ADMIN_SESSION_COOKIE_NAME } from "@/lib/admin-cookie-name";
import { verifyAdminSession } from "@/lib/admin-session";
import AdminLoginForm from "./AdminLoginForm";

const FEATURES = [
  { icon: Inbox, text: "Toutes les demandes clients centralisées" },
  { icon: BarChart3, text: "Statistiques et activité en temps réel" },
  { icon: ShieldCheck, text: "Accès sécurisé et privé" },
];

export default function AdminLoginPage() {
  const token = cookies().get(ADMIN_SESSION_COOKIE_NAME)?.value;
  if (verifyAdminSession(token)) {
    redirect("/admin/contacts");
  }

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      {/* Brand panel */}
      <div className="relative hidden overflow-hidden border-r border-edge bg-surface lg:flex lg:flex-col lg:justify-between p-12">
        <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-accent/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 right-0 h-[28rem] w-[28rem] rounded-full bg-accent-2/15 blur-3xl" />
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />

        <Link href="/" className="relative">
          <Image src="/logo-bretech.png" alt="Bredly Technologies" width={196} height={32} className="h-8 w-auto brightness-0 invert" priority />
        </Link>

        <div className="relative max-w-md">
          <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-accent">Console admin</p>
          <h2 className="font-display text-4xl font-bold leading-tight tracking-tight text-snow">
            Gérez vos demandes clients en un seul endroit.
          </h2>
          <ul className="mt-8 space-y-4">
            {FEATURES.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3 font-sans text-sm text-muted">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-edge bg-bg/60 text-accent">
                  <Icon size={15} />
                </span>
                {text}
              </li>
            ))}
          </ul>
        </div>

        <p className="relative font-mono text-[10px] text-dim">
          © {new Date().getFullYear()} Bredly Technologies LLC
        </p>
      </div>

      {/* Form */}
      <div className="flex items-center justify-center px-6 py-16">
        <AdminLoginForm />
      </div>
    </div>
  );
}
