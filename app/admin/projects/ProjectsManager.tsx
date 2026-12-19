"use client";

import { useMemo, useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  ExternalLink,
  Eye,
  EyeOff,
  FolderKanban,
  Loader2,
  Pencil,
  Plus,
  Search,
  Star,
  Trash2,
} from "lucide-react";
import type { PortfolioProjectRow } from "@/lib/portfolio";
import ProjectForm from "./ProjectForm";

async function api(url: string, method: string, body?: unknown) {
  const res = await fetch(url, {
    method,
    headers: body ? { "Content-Type": "application/json" } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });
  if (res.status === 401) {
    window.location.href = "/admin/login";
    throw new Error("unauthorized");
  }
  const data = (await res.json().catch(() => ({}))) as {
    error?: string;
    project?: PortfolioProjectRow;
  };
  if (!res.ok) throw new Error(data.error ?? "request_failed");
  return data;
}

type FormState = { mode: "create" } | { mode: "edit"; row: PortfolioProjectRow } | null;

export default function ProjectsManager({ initialRows }: { initialRows: PortfolioProjectRow[] }) {
  const [rows, setRows] = useState(initialRows);
  const [query, setQuery] = useState("");
  const [form, setForm] = useState<FormState>(null);
  const [busy, setBusy] = useState<string | null>(null);
  const [toast, setToast] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  function notify(type: "ok" | "err", text: string) {
    setToast({ type, text });
    setTimeout(() => setToast(null), 2500);
  }

  const stats = useMemo(
    () => ({
      total: rows.length,
      published: rows.filter((r) => r.published).length,
      featured: rows.filter((r) => r.published && r.featured).length,
      drafts: rows.filter((r) => !r.published).length,
    }),
    [rows]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return rows;
    return rows.filter((r) =>
      [r.title, r.description, r.category, r.href, ...r.tags].join(" ").toLowerCase().includes(q)
    );
  }, [rows, query]);

  async function toggle(row: PortfolioProjectRow, field: "published" | "featured") {
    const next = !row[field];
    setRows((rs) => rs.map((r) => (r.id === row.id ? { ...r, [field]: next } : r)));
    try {
      await api(`/api/admin/projects/${row.id}`, "PATCH", { [field]: next });
      notify(
        "ok",
        field === "published"
          ? next ? "Projet publié" : "Projet masqué du site"
          : next ? "Ajouté à la page d’accueil" : "Retiré de la page d’accueil"
      );
    } catch {
      setRows((rs) => rs.map((r) => (r.id === row.id ? { ...r, [field]: !next } : r)));
      notify("err", "Échec de la mise à jour");
    }
  }

  async function move(index: number, dir: -1 | 1) {
    const target = index + dir;
    if (target < 0 || target >= rows.length) return;
    const prev = rows;
    const next = [...rows];
    [next[index], next[target]] = [next[target], next[index]];
    setRows(next);
    try {
      await api("/api/admin/projects/reorder", "POST", { ids: next.map((r) => r.id) });
    } catch {
      setRows(prev);
      notify("err", "Échec du réordonnancement");
    }
  }

  async function remove(row: PortfolioProjectRow) {
    if (!confirm(`Supprimer « ${row.title} » définitivement ?`)) return;
    setBusy(row.id);
    try {
      await api(`/api/admin/projects/${row.id}`, "DELETE");
      setRows((rs) => rs.filter((r) => r.id !== row.id));
      notify("ok", "Projet supprimé");
    } catch {
      notify("err", "Suppression impossible");
    } finally {
      setBusy(null);
    }
  }

  async function save(values: Record<string, unknown>) {
    if (form?.mode === "edit") {
      const { project } = await api(`/api/admin/projects/${form.row.id}`, "PATCH", values);
      if (project) setRows((rs) => rs.map((r) => (r.id === project.id ? project : r)));
      notify("ok", "Projet mis à jour");
    } else {
      const { project } = await api("/api/admin/projects", "POST", values);
      if (project) setRows((rs) => [...rs, project]);
      notify("ok", "Projet créé");
    }
    setForm(null);
  }

  const canReorder = !query.trim();

  return (
    <>
      {/* Stats */}
      <div className="mb-6 grid grid-cols-2 gap-4 xl:grid-cols-4">
        {[
          { label: "Projets", value: stats.total },
          { label: "Publiés", value: stats.published },
          { label: "En vedette (accueil)", value: stats.featured },
          { label: "Brouillons", value: stats.drafts },
        ].map((s) => (
          <div key={s.label} className="rounded-xl border border-edge bg-surface p-5 shadow-card">
            <p className="font-sans text-xs text-muted">{s.label}</p>
            <p className="mt-2 font-display text-3xl font-bold tracking-tight text-snow">{s.value}</p>
          </div>
        ))}
      </div>

      <section className="rounded-xl border border-edge bg-surface shadow-card">
        {/* Toolbar */}
        <div className="flex flex-col gap-3 border-b border-edge p-4 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-dim" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Rechercher un projet, une techno…"
              className="h-9 w-full rounded-lg border border-edge bg-bg pl-9 pr-3 font-sans text-sm text-snow placeholder:text-dim focus:border-accent/60 focus:outline-none focus:ring-2 focus:ring-accent/20"
            />
          </div>
          <button
            type="button"
            onClick={() => setForm({ mode: "create" })}
            className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg bg-accent px-4 font-sans text-sm font-medium text-white hover:bg-accent-glow"
          >
            <Plus size={15} /> Nouveau projet
          </button>
        </div>

        {rows.length === 0 ? (
          <div className="px-6 py-20 text-center">
            <span className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-accent/10 text-accent">
              <FolderKanban size={22} />
            </span>
            <p className="font-display text-lg font-semibold text-snow">Aucun projet</p>
            <p className="mt-1 font-sans text-sm text-muted">Ajoutez votre premier projet au portfolio.</p>
          </div>
        ) : filtered.length === 0 ? (
          <p className="px-6 py-16 text-center font-sans text-sm text-muted">Aucun résultat.</p>
        ) : (
          <ul className="divide-y divide-edge/60">
            {filtered.map((row) => {
              const index = rows.findIndex((r) => r.id === row.id);
              return (
                <li key={row.id} className={`flex flex-col gap-4 p-4 md:flex-row md:items-center ${row.published ? "" : "opacity-60"}`}>
                  {/* Order */}
                  <div className="hidden flex-col md:flex">
                    <button
                      type="button"
                      onClick={() => void move(index, -1)}
                      disabled={!canReorder || index === 0}
                      className="rounded p-1 text-dim hover:bg-white/[0.04] hover:text-snow disabled:opacity-30 disabled:hover:bg-transparent"
                      aria-label="Monter"
                    >
                      <ArrowUp size={14} />
                    </button>
                    <button
                      type="button"
                      onClick={() => void move(index, 1)}
                      disabled={!canReorder || index === rows.length - 1}
                      className="rounded p-1 text-dim hover:bg-white/[0.04] hover:text-snow disabled:opacity-30 disabled:hover:bg-transparent"
                      aria-label="Descendre"
                    >
                      <ArrowDown size={14} />
                    </button>
                  </div>

                  {/* Thumbnail */}
                  <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden rounded-lg border border-edge bg-bg md:w-40">
                    {row.image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={row.image} alt="" className="h-full w-full object-cover object-top" loading="lazy" />
                    ) : (
                      <span className="flex h-full items-center justify-center font-display text-3xl font-bold text-accent/20">
                        {row.title.charAt(0)}
                      </span>
                    )}
                  </div>

                  {/* Info */}
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="font-display text-base font-semibold text-snow">{row.title}</p>
                      <span className="rounded-md border border-edge px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-wider text-muted">
                        {row.category}
                      </span>
                      {row.featured && (
                        <span className="inline-flex items-center gap-1 rounded-md border border-amber-400/30 bg-amber-400/10 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-wider text-amber-300">
                          <Star size={9} className="fill-current" /> Vedette
                        </span>
                      )}
                      {!row.published && (
                        <span className="rounded-md border border-edge bg-bg px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-wider text-dim">
                          Brouillon
                        </span>
                      )}
                    </div>
                    <p className="mt-1 line-clamp-2 font-sans text-sm text-muted">{row.description}</p>
                    <div className="mt-2 flex flex-wrap items-center gap-1.5">
                      {row.tags.map((t) => (
                        <span key={t} className="rounded-full border border-white/10 bg-white/[0.03] px-2 py-0.5 font-sans text-[10px] text-muted">
                          {t}
                        </span>
                      ))}
                      {row.href && (
                        <a
                          href={/^https?:\/\//.test(row.href) || row.href.startsWith("/") ? row.href : `https://${row.href}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="ml-1 inline-flex items-center gap-1 font-mono text-[10px] text-accent hover:text-snow"
                        >
                          <ExternalLink size={10} />
                          {row.href.replace(/^https?:\/\//, "").replace(/\/$/, "")}
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex shrink-0 items-center gap-1">
                    <IconButton
                      label={row.published ? "Masquer du site" : "Publier"}
                      onClick={() => void toggle(row, "published")}
                      active={row.published}
                    >
                      {row.published ? <Eye size={15} /> : <EyeOff size={15} />}
                    </IconButton>
                    <IconButton
                      label={row.featured ? "Retirer de l’accueil" : "Mettre en vedette sur l’accueil"}
                      onClick={() => void toggle(row, "featured")}
                      active={row.featured}
                      activeClass="text-amber-300"
                    >
                      <Star size={15} className={row.featured ? "fill-current" : ""} />
                    </IconButton>
                    <IconButton label="Modifier" onClick={() => setForm({ mode: "edit", row })}>
                      <Pencil size={15} />
                    </IconButton>
                    <IconButton label="Supprimer" onClick={() => void remove(row)} danger>
                      {busy === row.id ? <Loader2 size={15} className="animate-spin" /> : <Trash2 size={15} />}
                    </IconButton>
                  </div>
                </li>
              );
            })}
          </ul>
        )}

        <div className="flex items-center justify-between border-t border-edge px-4 py-3 font-mono text-[10px] text-dim">
          <span>{filtered.length} projet{filtered.length > 1 ? "s" : ""}</span>
          <span className="hidden sm:inline">
            {canReorder ? "Flèches ↑↓ : ordre d’affichage sur le site" : "Videz la recherche pour réordonner"}
          </span>
        </div>
      </section>

      {form && (
        <ProjectForm
          initial={form.mode === "edit" ? form.row : null}
          onCancel={() => setForm(null)}
          onSave={save}
        />
      )}

      {toast && (
        <div
          role="status"
          className={`fixed bottom-6 right-6 z-[60] rounded-lg border px-4 py-2.5 font-sans text-sm shadow-2xl ${
            toast.type === "ok"
              ? "border-emerald-500/30 bg-surface text-emerald-300"
              : "border-red-500/30 bg-surface text-red-300"
          }`}
        >
          {toast.text}
        </div>
      )}
    </>
  );
}

function IconButton({
  label,
  onClick,
  children,
  active,
  activeClass = "text-accent",
  danger,
}: {
  label: string;
  onClick: () => void;
  children: React.ReactNode;
  active?: boolean;
  activeClass?: string;
  danger?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      title={label}
      aria-label={label}
      className={`inline-flex h-9 w-9 items-center justify-center rounded-lg border border-transparent transition-colors ${
        danger
          ? "text-red-400/80 hover:border-red-500/30 hover:bg-red-500/10 hover:text-red-300"
          : `${active ? activeClass : "text-dim"} hover:border-edge hover:bg-white/[0.03] hover:text-snow`
      }`}
    >
      {children}
    </button>
  );
}
