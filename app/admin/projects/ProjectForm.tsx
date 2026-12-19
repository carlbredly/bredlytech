"use client";

import { FormEvent, useEffect, useState } from "react";
import { AlertCircle, Camera, Loader2, X } from "lucide-react";
import ProjectCard from "@/components/ProjectCard";
import { PROJECT_CATEGORIES, type ProjectCategory } from "@/lib/projects";
import type { PortfolioProjectRow } from "@/lib/portfolio";

const ERRORS: Record<string, string> = {
  title_required: "Le titre est obligatoire.",
  invalid_category: "Catégorie invalide.",
  invalid_url: "Lien ou URL d’image invalide.",
  save_failed: "Enregistrement impossible. Réessayez.",
  server_config: "La base de données n’est pas configurée.",
};

function normalizeUrl(raw: string) {
  const h = raw.trim();
  if (!h || /^https?:\/\//i.test(h) || h.startsWith("/")) return h;
  return `https://${h}`;
}

const inputClass =
  "w-full rounded-lg border border-edge bg-bg px-3 py-2 font-sans text-sm text-snow placeholder:text-dim focus:border-accent/60 focus:outline-none focus:ring-2 focus:ring-accent/20";

function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 flex items-baseline justify-between font-sans text-sm font-medium text-snow">
        {label}
        {hint && <span className="font-mono text-[10px] font-normal text-dim">{hint}</span>}
      </span>
      {children}
    </label>
  );
}

function Toggle({
  checked,
  onChange,
  label,
  description,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
  description: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="flex w-full items-center justify-between gap-4 rounded-lg border border-edge bg-bg/50 p-3 text-left hover:border-dim"
    >
      <span>
        <span className="block font-sans text-sm text-snow">{label}</span>
        <span className="block font-sans text-xs text-muted">{description}</span>
      </span>
      <span
        className={`relative h-5 w-9 shrink-0 rounded-full transition-colors ${checked ? "bg-accent" : "bg-edge"}`}
      >
        <span
          className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-transform ${
            checked ? "translate-x-[18px]" : "translate-x-0.5"
          }`}
        />
      </span>
    </button>
  );
}

export default function ProjectForm({
  initial,
  onCancel,
  onSave,
}: {
  initial: PortfolioProjectRow | null;
  onCancel: () => void;
  onSave: (values: Record<string, unknown>) => Promise<void>;
}) {
  const [title, setTitle] = useState(initial?.title ?? "");
  const [description, setDescription] = useState(initial?.description ?? "");
  const [category, setCategory] = useState<ProjectCategory>(initial?.category ?? "Web");
  const [tags, setTags] = useState((initial?.tags ?? []).join(", "));
  const [href, setHref] = useState(initial?.href ?? "");
  const [image, setImage] = useState(initial?.image ?? "");
  const [imageAlt, setImageAlt] = useState(initial?.image_alt ?? "");
  const [published, setPublished] = useState(initial?.published ?? true);
  const [featured, setFeatured] = useState(initial?.featured ?? false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && !saving && onCancel();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onCancel, saving]);

  const tagList = tags
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);

  function applyScreenshot() {
    const url = normalizeUrl(href);
    if (!url || url.startsWith("/")) {
      setError("Renseignez d’abord le lien du projet (URL publique).");
      return;
    }
    setError(null);
    setImage(`https://s.wordpress.com/mshots/v1/${encodeURIComponent(url)}?w=1280`);
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSaving(true);
    try {
      await onSave({
        title,
        description,
        category,
        tags: tagList,
        href: normalizeUrl(href),
        image: image.trim(),
        image_alt: imageAlt.trim() || title.trim(),
        published,
        featured,
      });
    } catch (err) {
      const code = err instanceof Error ? err.message : "";
      setError(ERRORS[code] ?? "Une erreur est survenue.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label={initial ? "Modifier le projet" : "Nouveau projet"}>
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => !saving && onCancel()} />
      <form
        onSubmit={onSubmit}
        className="absolute inset-y-0 right-0 flex w-full max-w-4xl flex-col border-l border-edge bg-surface shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-edge px-6 py-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-dim">Portfolio</p>
            <h2 className="font-display text-lg font-semibold text-snow">
              {initial ? `Modifier « ${initial.title} »` : "Nouveau projet"}
            </h2>
          </div>
          <button
            type="button"
            onClick={onCancel}
            disabled={saving}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-muted hover:bg-white/[0.04] hover:text-snow"
            aria-label="Fermer"
          >
            <X size={18} />
          </button>
        </div>

        <div className="grid flex-1 overflow-y-auto lg:grid-cols-[1fr_320px]">
          {/* Fields */}
          <div className="space-y-5 p-6">
            <Field label="Titre" hint="obligatoire">
              <input value={title} onChange={(e) => setTitle(e.target.value)} required maxLength={120} className={inputClass} placeholder="Nom du projet" autoFocus />
            </Field>

            <Field label="Description" hint={`${description.length}/1000`}>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                maxLength={1000}
                rows={4}
                className={`${inputClass} resize-y`}
                placeholder="Ce que fait le projet, pour qui, points forts…"
              />
            </Field>

            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Catégorie">
                <select value={category} onChange={(e) => setCategory(e.target.value as ProjectCategory)} className={inputClass}>
                  {PROJECT_CATEGORIES.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </Field>
              <Field label="Technologies" hint="séparées par des virgules">
                <input value={tags} onChange={(e) => setTags(e.target.value)} className={inputClass} placeholder="Next.js, TypeScript, Supabase" />
              </Field>
            </div>

            <Field label="Lien du projet">
              <input value={href} onChange={(e) => setHref(e.target.value)} className={inputClass} placeholder="https://monprojet.vercel.app" />
            </Field>

            <Field label="Image" hint="URL d’une image ou capture auto">
              <div className="flex gap-2">
                <input value={image} onChange={(e) => setImage(e.target.value)} className={inputClass} placeholder="https://…/capture.jpg" />
                <button
                  type="button"
                  onClick={applyScreenshot}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-edge px-3 font-sans text-sm text-muted hover:text-snow"
                  title="Générer une capture d’écran du site à partir du lien"
                >
                  <Camera size={15} /> Capture
                </button>
              </div>
            </Field>

            <Field label="Texte alternatif de l’image" hint="accessibilité / SEO">
              <input value={imageAlt} onChange={(e) => setImageAlt(e.target.value)} maxLength={200} className={inputClass} placeholder={title || "Description de l’image"} />
            </Field>

            <div className="grid gap-3 sm:grid-cols-2">
              <Toggle checked={published} onChange={setPublished} label="Publié" description="Visible sur /portfolio" />
              <Toggle checked={featured} onChange={setFeatured} label="En vedette" description="Affiché sur la page d’accueil" />
            </div>
          </div>

          {/* Preview */}
          <div className="border-t border-edge bg-bg/40 p-6 lg:border-l lg:border-t-0">
            <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.18em] text-dim">Aperçu</p>
            <div className="pointer-events-none">
              <ProjectCard
                key={image}
                title={title || "Titre du projet"}
                description={description || "La description du projet apparaîtra ici."}
                tags={tagList}
                category={category}
                href={href || undefined}
                image={image || undefined}
                imageAlt={imageAlt}
              />
            </div>
            <p className="mt-3 font-sans text-xs text-dim">
              La capture automatique peut prendre quelques secondes à se générer la première fois.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 border-t border-edge px-6 py-4">
          {error && (
            <p className="flex items-center gap-2 font-sans text-sm text-red-300" role="alert">
              <AlertCircle size={15} /> {error}
            </p>
          )}
          <div className="ml-auto flex gap-2">
            <button type="button" onClick={onCancel} disabled={saving} className="rounded-lg border border-edge px-4 py-2 font-sans text-sm text-muted hover:text-snow">
              Annuler
            </button>
            <button
              type="submit"
              disabled={saving || !title.trim()}
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2 font-sans text-sm font-medium text-white hover:bg-accent-glow disabled:opacity-50"
            >
              {saving && <Loader2 size={15} className="animate-spin" />}
              {initial ? "Enregistrer" : "Créer le projet"}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
