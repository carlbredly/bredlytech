/**
 * URL publique du site (SEO, aperçus réseaux sociaux, sitemap, JSON-LD).
 * Priorité : NEXT_PUBLIC_SITE_URL → domaine de production Vercel
 * (VERCEL_PROJECT_PRODUCTION_URL, suit automatiquement un futur domaine perso)
 * → bredlytech.vercel.app.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://bredlytech.vercel.app")
).replace(/\/$/, "");

export const SITE_NAME = "Bredly Technologies LLC";

export const SITE_DESCRIPTION =
  "Software & AI agency building custom web apps, SaaS platforms, and AI-powered digital experiences for modern businesses.";

export const TWITTER_HANDLE = "@carlbredlyai";
