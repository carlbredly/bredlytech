import type { Metadata } from "next";
import { SITE_NAME, SITE_URL, TWITTER_HANDLE } from "@/lib/site-config";

interface PageSeo {
  /** Titre court de la page (le gabarit ajoute « | Bredly Technologies »). */
  title: string;
  /** Description pour Google (≈150-160 caractères). */
  description: string;
  /** Chemin de la page, ex. "/about" ("" pour l'accueil). */
  path: string;
  /** Titre et description des aperçus de partage (par défaut : title / description). */
  shareTitle?: string;
  shareDescription?: string;
}

/**
 * Métadonnées complètes d'une page : canonical, Open Graph et Twitter.
 * Next.js remplace (sans fusionner) les objets openGraph/twitter d'une page :
 * on redonne donc ici tous les champs communs (type, siteName, locale, card…).
 * Les images d'aperçu viennent des fichiers opengraph-image.tsx de chaque route.
 */
export function pageMetadata({
  title,
  description,
  path,
  shareTitle,
  shareDescription,
}: PageSeo): Metadata {
  const url = `${SITE_URL}${path}`;
  const ogTitle = shareTitle ?? `${title} — ${SITE_NAME}`;
  const ogDescription = shareDescription ?? description;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: SITE_NAME,
      url,
      title: ogTitle,
      description: ogDescription,
    },
    twitter: {
      card: "summary_large_image",
      site: TWITTER_HANDLE,
      creator: TWITTER_HANDLE,
      title: ogTitle,
      description: ogDescription,
    },
  };
}
