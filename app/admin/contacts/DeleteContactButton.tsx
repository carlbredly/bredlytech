"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Trash2 } from "lucide-react";

interface Props {
  id: string;
  onDeleted?: () => void;
}

export default function DeleteContactButton({ id, onDeleted }: Props) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleDelete() {
    if (
      !confirm(
        "Supprimer ce message définitivement ? Cette action est irréversible."
      )
    ) {
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(`/api/admin/contacts/${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
      if (res.status === 401) {
        window.location.href = "/admin/login";
        return;
      }
      if (!res.ok) {
        const data = (await res.json().catch(() => ({}))) as { error?: string };
        alert(
          data.error === "delete_failed"
            ? "Suppression impossible. Réessayez."
            : "Suppression impossible."
        );
        return;
      }
      onDeleted?.();
      router.refresh();
    } catch {
      alert("Erreur réseau.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      type="button"
      onClick={() => void handleDelete()}
      disabled={loading}
      className="inline-flex items-center gap-2 rounded-lg border border-red-500/25 px-4 py-2 font-sans text-sm text-red-400 transition-colors hover:border-red-400/50 hover:bg-red-500/10 hover:text-red-300 disabled:opacity-50"
      aria-label="Supprimer ce message"
    >
      {loading ? (
        <Loader2 size={15} className="animate-spin shrink-0" />
      ) : (
        <Trash2 size={15} className="shrink-0" />
      )}
      Supprimer
    </button>
  );
}
