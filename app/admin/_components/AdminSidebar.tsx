"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ExternalLink,
  FolderKanban,
  LayoutDashboard,
  Menu,
  MessageSquare,
  Settings,
  X,
} from "lucide-react";
import LogoutButton from "../contacts/LogoutButton";

const NAV = [
  { href: "/admin/contacts", label: "Messages", icon: MessageSquare },
  { href: "/admin/projects", label: "Portfolio", icon: FolderKanban },
  { href: "/admin/settings", label: "Paramètres", icon: Settings },
] as const;

function NavContent({ pathname }: { pathname: string }) {
  return (
    <div className="flex h-full flex-col">
      <div className="px-5 pt-6 pb-8">
        <Link href="/admin/contacts" className="block">
          <Image
            src="/logo-bretech.png"
            alt="Bredly Technologies"
            width={163}
            height={27}
            className="h-6 w-auto brightness-0 invert"
            priority
          />
        </Link>
        <p className="mt-3 inline-flex items-center gap-1.5 rounded-md border border-edge bg-bg/60 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.18em] text-dim">
          <LayoutDashboard size={10} />
          Console admin
        </p>
      </div>

      <nav className="flex-1 px-3" aria-label="Navigation admin">
        <p className="px-3 mb-2 font-mono text-[9px] uppercase tracking-[0.2em] text-dim">
          Gestion
        </p>
        <ul className="space-y-1">
          {NAV.map(({ href, label, icon: Icon }) => {
            const active = pathname.startsWith(href);
            return (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={`group flex items-center gap-3 rounded-lg px-3 py-2 font-sans text-sm transition-colors ${
                    active
                      ? "bg-accent/10 text-snow ring-1 ring-inset ring-accent/25"
                      : "text-muted hover:bg-white/[0.03] hover:text-snow"
                  }`}
                >
                  <Icon
                    size={16}
                    className={active ? "text-accent" : "text-dim group-hover:text-muted"}
                  />
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>

        <p className="px-3 mt-8 mb-2 font-mono text-[9px] uppercase tracking-[0.2em] text-dim">
          Raccourcis
        </p>
        <Link
          href="/"
          target="_blank"
          className="flex items-center gap-3 rounded-lg px-3 py-2 font-sans text-sm text-muted hover:bg-white/[0.03] hover:text-snow transition-colors"
        >
          <ExternalLink size={16} className="text-dim" />
          Voir le site
        </Link>
      </nav>

      <div className="border-t border-edge p-4">
        <div className="mb-3 flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-accent to-accent-2 font-display text-xs font-bold text-white">
            BT
          </span>
          <div className="min-w-0">
            <p className="truncate font-sans text-sm text-snow">Administrateur</p>
            <p className="truncate font-mono text-[10px] text-dim">
              Bredly Technologies LLC
            </p>
          </div>
        </div>
        <LogoutButton />
      </div>
    </div>
  );
}

export default function AdminSidebar() {
  const pathname = usePathname() ?? "";
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <>
      {/* Desktop */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 border-r border-edge bg-surface/80 backdrop-blur lg:block">
        <NavContent pathname={pathname} />
      </aside>

      {/* Mobile trigger */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="fixed left-4 top-4 z-40 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-edge bg-surface text-muted hover:text-snow lg:hidden"
        aria-label="Ouvrir le menu"
      >
        <Menu size={18} />
      </button>

      {/* Mobile drawer */}
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />
          <aside className="absolute inset-y-0 left-0 w-72 border-r border-edge bg-surface shadow-2xl">
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="absolute right-3 top-5 inline-flex h-8 w-8 items-center justify-center rounded-lg text-muted hover:text-snow"
              aria-label="Fermer le menu"
            >
              <X size={18} />
            </button>
            <NavContent pathname={pathname} />
          </aside>
        </div>
      )}
    </>
  );
}
