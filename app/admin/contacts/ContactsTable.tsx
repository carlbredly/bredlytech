"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowDownWideNarrow,
  ArrowUpWideNarrow,
  Building2,
  Check,
  Copy,
  Download,
  Inbox,
  Reply,
  Search,
  X,
} from "lucide-react";
import type { ContactSubmissionRow } from "@/lib/contacts";
import DeleteContactButton from "./DeleteContactButton";

function initials(name: string) {
  return (
    name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((p) => p[0]?.toUpperCase())
      .join("") || "?"
  );
}

function relative(iso: string) {
  const diff = (new Date(iso).getTime() - Date.now()) / 1000;
  const rtf = new Intl.RelativeTimeFormat("fr", { numeric: "auto" });
  const abs = Math.abs(diff);
  if (abs < 60) return rtf.format(Math.round(diff), "second");
  if (abs < 3600) return rtf.format(Math.round(diff / 60), "minute");
  if (abs < 86400) return rtf.format(Math.round(diff / 3600), "hour");
  if (abs < 86400 * 30) return rtf.format(Math.round(diff / 86400), "day");
  return new Intl.DateTimeFormat("fr-FR", { dateStyle: "medium" }).format(new Date(iso));
}

function fullDate(iso: string) {
  return new Intl.DateTimeFormat("fr-FR", { dateStyle: "full", timeStyle: "short" }).format(
    new Date(iso)
  );
}

function toCsv(rows: ContactSubmissionRow[]) {
  const esc = (v: string) => `"${(v ?? "").replace(/"/g, '""')}"`;
  const head = ["Date", "Nom", "E-mail", "Entreprise", "Type de projet", "Message"];
  const lines = rows.map((r) =>
    [r.created_at, r.name, r.email, r.company, r.project_type, r.message].map(esc).join(",")
  );
  return "\uFEFF" + [head.join(","), ...lines].join("\r\n");
}

const AVATAR_COLORS = [
  "from-blue-500 to-indigo-500",
  "from-violet-500 to-fuchsia-500",
  "from-orange-400 to-rose-500",
  "from-emerald-400 to-teal-500",
  "from-sky-400 to-cyan-500",
];

function avatarColor(seed: string) {
  let h = 0;
  for (const c of seed) h = (h * 31 + c.charCodeAt(0)) | 0;
  return AVATAR_COLORS[Math.abs(h) % AVATAR_COLORS.length];
}

function Avatar({ name, size = "sm" }: { name: string; size?: "sm" | "lg" }) {
  return (
    <span
      className={`flex shrink-0 items-center justify-center rounded-full bg-gradient-to-br font-display font-bold text-white ${avatarColor(
        name
      )} ${size === "lg" ? "h-12 w-12 text-base" : "h-9 w-9 text-xs"}`}
    >
      {initials(name)}
    </span>
  );
}

export default function ContactsTable({ rows }: { rows: ContactSubmissionRow[] }) {
  const [query, setQuery] = useState("");
  const [type, setType] = useState("all");
  const [desc, setDesc] = useState(true);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const types = useMemo(
    () =>
      Array.from(new Set(rows.map((r) => r.project_type?.trim()).filter(Boolean))).sort(),
    [rows]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const out = rows.filter((r) => {
      if (type !== "all" && r.project_type?.trim() !== type) return false;
      if (!q) return true;
      return [r.name, r.email, r.company, r.message, r.project_type]
        .join(" ")
        .toLowerCase()
        .includes(q);
    });
    return desc ? out : [...out].reverse();
  }, [rows, query, type, desc]);

  const selected = rows.find((r) => r.id === selectedId) ?? null;

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setSelectedId(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected]);

  function exportCsv() {
    const blob = new Blob([toCsv(filtered)], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `messages-contact-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  async function copyEmail(email: string) {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* ignore */
    }
  }

  if (rows.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-edge bg-surface/50 px-6 py-20 text-center">
        <span className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-accent/10 text-accent">
          <Inbox size={22} />
        </span>
        <p className="font-display text-lg font-semibold text-snow">Aucun message pour le moment</p>
        <p className="mt-1 font-sans text-sm text-muted">
          Les demandes envoyées via le formulaire de contact apparaîtront ici.
        </p>
      </div>
    );
  }

  return (
    <section className="rounded-xl border border-edge bg-surface shadow-card" aria-label="Messages">
      {/* Toolbar */}
      <div className="flex flex-col gap-3 border-b border-edge p-4 md:flex-row md:items-center">
        <div className="relative flex-1">
          <Search size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-dim" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Rechercher un nom, e-mail, entreprise, message…"
            className="h-9 w-full rounded-lg border border-edge bg-bg pl-9 pr-3 font-sans text-sm text-snow placeholder:text-dim focus:border-accent/60 focus:outline-none focus:ring-2 focus:ring-accent/20"
          />
        </div>
        <div className="flex items-center gap-2">
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="h-9 rounded-lg border border-edge bg-bg px-3 font-sans text-sm text-snow focus:border-accent/60 focus:outline-none"
            aria-label="Filtrer par type de projet"
          >
            <option value="all">Tous les types</option>
            {types.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={() => setDesc((d) => !d)}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-edge bg-bg px-3 font-sans text-sm text-muted hover:text-snow"
            title={desc ? "Plus récents d’abord" : "Plus anciens d’abord"}
          >
            {desc ? <ArrowDownWideNarrow size={15} /> : <ArrowUpWideNarrow size={15} />}
            <span className="hidden sm:inline">{desc ? "Récents" : "Anciens"}</span>
          </button>
          <button
            type="button"
            onClick={exportCsv}
            disabled={filtered.length === 0}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-accent px-3 font-sans text-sm font-medium text-white hover:bg-accent-glow disabled:opacity-50"
          >
            <Download size={15} />
            <span className="hidden sm:inline">Exporter CSV</span>
          </button>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="px-6 py-16 text-center">
          <p className="font-sans text-sm text-muted">Aucun résultat pour ces filtres.</p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setType("all");
            }}
            className="mt-3 font-sans text-sm text-accent hover:text-snow"
          >
            Réinitialiser les filtres
          </button>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left">
            <thead>
              <tr className="border-b border-edge font-mono text-[10px] uppercase tracking-[0.14em] text-dim">
                <th className="px-4 py-3 font-medium">Contact</th>
                <th className="px-4 py-3 font-medium">Entreprise</th>
                <th className="px-4 py-3 font-medium">Type</th>
                <th className="px-4 py-3 font-medium">Message</th>
                <th className="px-4 py-3 font-medium text-right">Reçu</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((r) => (
                <tr
                  key={r.id}
                  onClick={() => setSelectedId(r.id)}
                  onKeyDown={(e) => e.key === "Enter" && setSelectedId(r.id)}
                  tabIndex={0}
                  className={`cursor-pointer border-b border-edge/60 last:border-0 transition-colors hover:bg-white/[0.02] focus:bg-white/[0.03] focus:outline-none ${
                    selectedId === r.id ? "bg-accent/[0.06]" : ""
                  }`}
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <Avatar name={r.name} />
                      <div className="min-w-0">
                        <p className="truncate font-sans text-sm font-medium text-snow">{r.name}</p>
                        <p className="truncate font-sans text-xs text-muted">{r.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 font-sans text-sm text-muted">
                    {r.company || <span className="text-dim">—</span>}
                  </td>
                  <td className="px-4 py-3">
                    {r.project_type ? (
                      <span className="inline-flex whitespace-nowrap rounded-md border border-accent/25 bg-accent/10 px-2 py-0.5 font-mono text-[10px] text-accent-glow">
                        {r.project_type}
                      </span>
                    ) : (
                      <span className="text-dim">—</span>
                    )}
                  </td>
                  <td className="max-w-[320px] px-4 py-3">
                    <p className="truncate font-sans text-sm text-muted">{r.message}</p>
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-right font-mono text-[11px] text-dim">
                    <time dateTime={r.created_at} title={fullDate(r.created_at)}>
                      {relative(r.created_at)}
                    </time>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="flex items-center justify-between border-t border-edge px-4 py-3 font-mono text-[10px] text-dim">
        <span>
          {filtered.length} sur {rows.length} message{rows.length > 1 ? "s" : ""}
        </span>
        <span className="hidden sm:inline">Cliquez sur une ligne pour voir le détail</span>
      </div>

      {/* Detail panel */}
      {selected && (
        <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="Détail du message">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setSelectedId(null)} />
          <aside className="absolute inset-y-0 right-0 flex w-full max-w-lg flex-col border-l border-edge bg-surface shadow-2xl">
            <div className="flex items-center justify-between border-b border-edge px-6 py-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-dim">Message</p>
              <button
                type="button"
                onClick={() => setSelectedId(null)}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-muted hover:bg-white/[0.04] hover:text-snow"
                aria-label="Fermer"
              >
                <X size={18} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6">
              <div className="flex items-center gap-4">
                <Avatar name={selected.name} size="lg" />
                <div className="min-w-0">
                  <p className="truncate font-display text-xl font-semibold text-snow">{selected.name}</p>
                  <a
                    href={`mailto:${selected.email}`}
                    className="truncate font-sans text-sm text-accent hover:text-snow"
                  >
                    {selected.email}
                  </a>
                </div>
              </div>

              <dl className="mt-6 grid grid-cols-2 gap-3">
                <div className="rounded-lg border border-edge bg-bg/50 p-3">
                  <dt className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-wider text-dim">
                    <Building2 size={11} /> Entreprise
                  </dt>
                  <dd className="mt-1 truncate font-sans text-sm text-snow">{selected.company || "—"}</dd>
                </div>
                <div className="rounded-lg border border-edge bg-bg/50 p-3">
                  <dt className="font-mono text-[9px] uppercase tracking-wider text-dim">Type de projet</dt>
                  <dd className="mt-1 truncate font-sans text-sm text-snow">{selected.project_type || "—"}</dd>
                </div>
                <div className="col-span-2 rounded-lg border border-edge bg-bg/50 p-3">
                  <dt className="font-mono text-[9px] uppercase tracking-wider text-dim">Reçu le</dt>
                  <dd className="mt-1 font-sans text-sm text-snow first-letter:uppercase">
                    {fullDate(selected.created_at)}
                  </dd>
                </div>
              </dl>

              <div className="mt-6">
                <p className="mb-2 font-mono text-[9px] uppercase tracking-wider text-dim">Message</p>
                <div className="whitespace-pre-wrap rounded-lg border border-edge bg-bg/50 p-4 font-sans text-sm leading-relaxed text-muted">
                  {selected.message}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 border-t border-edge px-6 py-4">
              <a
                href={`mailto:${selected.email}?subject=${encodeURIComponent(
                  `Re: Votre demande${selected.project_type ? ` — ${selected.project_type}` : ""} | Bredly Technologies`
                )}`}
                className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2 font-sans text-sm font-medium text-white hover:bg-accent-glow"
              >
                <Reply size={15} /> Répondre
              </a>
              <button
                type="button"
                onClick={() => void copyEmail(selected.email)}
                className="inline-flex items-center gap-2 rounded-lg border border-edge px-4 py-2 font-sans text-sm text-muted hover:text-snow"
              >
                {copied ? <Check size={15} className="text-emerald-400" /> : <Copy size={15} />}
                {copied ? "Copié" : "Copier l’e-mail"}
              </button>
              <div className="ml-auto">
                <DeleteContactButton id={selected.id} onDeleted={() => setSelectedId(null)} />
              </div>
            </div>
          </aside>
        </div>
      )}
    </section>
  );
}

