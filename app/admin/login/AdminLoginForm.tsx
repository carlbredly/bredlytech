"use client";

import { useState, FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertCircle, ArrowLeft, ArrowRight, Eye, EyeOff, Loader2, Lock } from "lucide-react";

export default function AdminLoginForm() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (!res.ok) {
        setError("Mot de passe incorrect.");
        setPassword("");
        return;
      }
      router.push("/admin/contacts");
      router.refresh();
    } catch {
      setError("Erreur réseau. Réessayez.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="w-full max-w-sm">
      <Image
        src="/logo-bretech.png"
        alt="Bredly Technologies"
        width={163}
        height={27}
        className="mb-10 h-7 w-auto brightness-0 invert lg:hidden"
        priority
      />

      <span className="mb-6 flex h-11 w-11 items-center justify-center rounded-xl border border-edge bg-surface text-accent shadow-card">
        <Lock size={18} />
      </span>
      <h1 className="font-display text-2xl font-bold tracking-tight text-snow">Connexion</h1>
      <p className="mt-1 font-sans text-sm text-muted">
        Entrez votre mot de passe administrateur pour continuer.
      </p>

      <form onSubmit={onSubmit} className="mt-8 space-y-5">
        <div>
          <label htmlFor="admin-password" className="mb-1.5 block font-sans text-sm font-medium text-snow">
            Mot de passe
          </label>
          <div className="relative">
            <input
              id="admin-password"
              name="password"
              type={show ? "text" : "password"}
              autoComplete="current-password"
              autoFocus
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="••••••••"
              className="h-11 w-full rounded-lg border border-edge bg-surface px-3 pr-10 font-sans text-sm text-snow placeholder:text-dim focus:border-accent/60 focus:outline-none focus:ring-2 focus:ring-accent/20"
            />
            <button
              type="button"
              onClick={() => setShow((s) => !s)}
              className="absolute right-2 top-1/2 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-md text-dim hover:text-snow"
              aria-label={show ? "Masquer le mot de passe" : "Afficher le mot de passe"}
            >
              {show ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
        </div>

        {error && (
          <div
            className="flex items-center gap-2 rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2.5 font-sans text-sm text-red-300"
            role="alert"
          >
            <AlertCircle size={15} className="shrink-0" />
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={loading || !password}
          className="group inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-accent px-6 font-sans text-sm font-semibold text-white shadow-glow transition-colors hover:bg-accent-glow disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none"
        >
          {loading ? (
            <>
              <Loader2 size={16} className="animate-spin" />
              Connexion…
            </>
          ) : (
            <>
              Se connecter
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
            </>
          )}
        </button>
      </form>

      <Link
        href="/"
        className="mt-10 inline-flex items-center gap-1.5 font-sans text-xs text-dim hover:text-muted"
      >
        <ArrowLeft size={13} /> Retour au site
      </Link>
    </div>
  );
}
