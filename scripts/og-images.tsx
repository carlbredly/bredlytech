/**
 * Génère les images de partage (Open Graph / Twitter) et les icônes du site
 * en fichiers PNG statiques dans app/ :
 *   app/opengraph-image.png (+ .alt.txt), app/<page>/opengraph-image.png,
 *   app/icon.png, app/apple-icon.png
 *
 * Usage : npm run og:generate   (à relancer après un changement de texte ou de domaine)
 *
 * Pourquoi des fichiers statiques : le générateur dynamique de Next 14.2.3
 * (@vercel/og) plante sous Windows, et des PNG figés sont plus rapides à servir.
 * On charge ici une copie corrigée de @vercel/og (chemins de fichiers Windows).
 */
import React from "react";
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { tmpdir } from "node:os";
import { pathToFileURL } from "node:url";

const ROOT = join(__dirname, "..");
const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://bredlytech.vercel.app").replace(/\/$/, "");

// eslint-disable-next-line @typescript-eslint/no-explicit-any
let ImageResponse: any;

async function loadImageResponse() {
  const ogDir = join(ROOT, "node_modules/next/dist/compiled/@vercel/og");
  const src = await readFile(join(ogDir, "index.node.js"), "utf8");
  const patched = src.replace(
    /fileURLToPath\(join\(import\.meta\.url, "\.\.\/([^"]+)"\)\)/g,
    (_m, file) => JSON.stringify(join(ogDir, file))
  );
  const tmp = join(tmpdir(), `bredly-og-${process.pid}.mjs`);
  await writeFile(tmp, patched);
  // import() natif (sucrase le convertirait en require, incompatible avec ce module ESM)
  const nativeImport = new Function("u", "return import(u)") as (u: string) => Promise<{ ImageResponse: unknown }>;
  const mod = await nativeImport(pathToFileURL(tmp).href);
  ImageResponse = mod.ImageResponse;
}

/** Format recommandé par Facebook, LinkedIn, X, WhatsApp, Slack… */
const OG_SIZE = { width: 1200, height: 630 };

const COLORS = {
  bg: "#05060B",
  snow: "#F4F6FB",
  muted: "#9AA3B5",
  dim: "#5E6679",
  edge: "#1C2131",
  accent: "#3B82F6",
  accentGlow: "#60A5FA",
  violet: "#8B5CF6",
};

async function loadAssets() {
  const root = ROOT;
  const [display, body, mono, logo] = await Promise.all([
    readFile(join(root, "assets/fonts/InterTight-Bold.ttf")),
    readFile(join(root, "assets/fonts/Inter-Regular.ttf")),
    readFile(join(root, "assets/fonts/JetBrainsMono-Medium.ttf")),
    readFile(join(root, "public/logo-bretech-white.png")),
  ]);
  return {
    fonts: [
      { name: "Inter Tight", data: display, weight: 700 as const, style: "normal" as const },
      { name: "Inter", data: body, weight: 400 as const, style: "normal" as const },
      { name: "JetBrains Mono", data: mono, weight: 500 as const, style: "normal" as const },
    ],
    logo: `data:image/png;base64,${logo.toString("base64")}`,
  };
}

interface OgImageProps {
  /** Petit libellé au-dessus du titre (ex. « Services »). */
  eyebrow: string;
  /** Titre principal ; une partie peut être mise en couleur via `highlight`. */
  title: string;
  /** Mot ou groupe de mots du titre à afficher en dégradé. */
  highlight?: string;
  subtitle: string;
  /** Pastilles affichées en bas (technos, services…). */
  chips?: string[];
}

/** Image d'aperçu 1200×630 aux couleurs du site. */
async function renderOgImage({ eyebrow, title, highlight, subtitle, chips = [] }: OgImageProps) {
  const { fonts, logo } = await loadAssets();
  const host = SITE_URL.replace(/^https?:\/\//, "");

  const parts =
    highlight && title.includes(highlight)
      ? [title.slice(0, title.indexOf(highlight)), highlight, title.slice(title.indexOf(highlight) + highlight.length)]
      : [title, "", ""];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          backgroundColor: COLORS.bg,
          backgroundImage: `radial-gradient(circle at 85% 0%, rgba(59,130,246,0.38), transparent 45%), radial-gradient(circle at 100% 100%, rgba(139,92,246,0.30), transparent 45%), radial-gradient(circle at 0% 100%, rgba(59,130,246,0.12), transparent 40%)`,
          fontFamily: "Inter",
          color: COLORS.snow,
        }}
      >
        {/* Grille de points */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            backgroundImage: "radial-gradient(rgba(255,255,255,0.07) 1.2px, transparent 1.2px)",
            backgroundSize: "28px 28px",
          }}
        />

        {/* En-tête */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logo} width={196} height={32} alt="" />
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "8px 16px",
              borderRadius: 999,
              border: `1px solid rgba(59,130,246,0.35)`,
              backgroundColor: "rgba(59,130,246,0.10)",
              fontFamily: "JetBrains Mono",
              fontSize: 18,
              color: COLORS.accentGlow,
              letterSpacing: 1,
            }}
          >
            <div style={{ width: 8, height: 8, borderRadius: 999, backgroundColor: "#34D399", display: "flex" }} />
            Now accepting new clients
          </div>
        </div>

        {/* Contenu */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontFamily: "JetBrains Mono",
              fontSize: 22,
              textTransform: "uppercase",
              letterSpacing: 5,
              color: COLORS.accentGlow,
              marginBottom: 22,
            }}
          >
            {eyebrow}
          </div>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              fontFamily: "Inter Tight",
              fontSize: title.length > 38 ? 64 : 76,
              lineHeight: 1.05,
              letterSpacing: -2.5,
              maxWidth: 1000,
            }}
          >
            <span style={{ whiteSpace: "pre-wrap" }}>{parts[0]}</span>
            {parts[1] && (
              <span
                style={{
                  whiteSpace: "pre-wrap",
                  backgroundImage: `linear-gradient(90deg, ${COLORS.accentGlow}, ${COLORS.violet})`,
                  backgroundClip: "text",
                  color: "transparent",
                }}
              >
                {parts[1]}
              </span>
            )}
            {parts[2] && <span style={{ whiteSpace: "pre-wrap" }}>{parts[2]}</span>}
          </div>
          <div style={{ display: "flex", marginTop: 26, fontSize: 28, lineHeight: 1.4, color: COLORS.muted, maxWidth: 900 }}>
            {subtitle}
          </div>
        </div>

        {/* Pied */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", gap: 10 }}>
            {chips.slice(0, 5).map((c) => (
              <div
                key={c}
                style={{
                  display: "flex",
                  padding: "8px 16px",
                  borderRadius: 999,
                  border: "1px solid rgba(255,255,255,0.12)",
                  backgroundColor: "rgba(255,255,255,0.04)",
                  fontSize: 20,
                  color: COLORS.muted,
                }}
              >
                {c}
              </div>
            ))}
          </div>
          <div style={{ display: "flex", fontFamily: "JetBrains Mono", fontSize: 20, color: COLORS.dim }}>{host}</div>
        </div>
      </div>
    ),
    { ...OG_SIZE, fonts }
  );
}

/** Monogramme « B » de la marque, pour favicon et icône Apple. */
async function renderBrandIcon(px: number, radius: number) {
  const display = await readFile(join(ROOT, "assets/fonts/InterTight-Bold.ttf"));
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: radius,
          backgroundImage: `linear-gradient(135deg, ${COLORS.accent} 0%, ${COLORS.violet} 100%)`,
          fontFamily: "Inter Tight",
          fontSize: Math.round(px * 0.62),
          color: "#FFFFFF",
          letterSpacing: -1,
        }}
      >
        B
      </div>
    ),
    {
      width: px,
      height: px,
      fonts: [{ name: "Inter Tight", data: display, weight: 700, style: "normal" }],
    }
  );
}

// ─── Pages ─────────────────────────────────────────────────────────────
const PAGES: Array<{ dir: string; alt: string } & OgImageProps> = [
  {
    dir: "",
    alt: "Bredly Technologies — We build software that scales.",
    eyebrow: "Software & AI Agency",
    title: "We build software that scales.",
    highlight: "that scales.",
    subtitle: "Custom web apps, SaaS platforms, and AI-powered experiences for modern businesses.",
    chips: ["Web Apps", "SaaS", "Mobile", "AI", "UI/UX"],
  },
  {
    dir: "about",
    alt: "About Bredly Technologies — Built by engineers. Driven by craft.",
    eyebrow: "About us",
    title: "Built by engineers. Driven by craft.",
    highlight: "Driven by craft.",
    subtitle: "Our story, mission, and the values behind every web, SaaS, and AI project.",
    chips: ["Innovation", "Quality", "Speed", "Partnership"],
  },
  {
    dir: "services",
    alt: "Bredly Technologies services — Web, mobile, SaaS, AI and UI/UX.",
    eyebrow: "Services",
    title: "Services built for impact.",
    highlight: "for impact.",
    subtitle: "Web development, mobile apps, SaaS platforms, AI solutions, and UI/UX design.",
    chips: ["Web", "Mobile", "SaaS", "AI", "UI/UX"],
  },
  {
    dir: "portfolio",
    alt: "Bredly Technologies portfolio — Selected work.",
    eyebrow: "Selected work",
    title: "Products built with precision.",
    highlight: "precision.",
    subtitle: "Web apps, SaaS platforms, and AI products shipped for clients across industries.",
    chips: ["Next.js", "React", "TypeScript", "AI"],
  },
  {
    dir: "contact",
    alt: "Contact Bredly Technologies — Let’s build something.",
    eyebrow: "Contact",
    title: "Let’s build something.",
    highlight: "something.",
    subtitle: "Tell us about your project — web app, SaaS, mobile, or AI. We reply within 24 hours.",
    chips: ["Web App", "SaaS", "Mobile", "AI"],
  },
];

async function save(rel: string, res: Response) {
  const file = join(ROOT, rel);
  if (!existsSync(dirname(file))) await mkdir(dirname(file), { recursive: true });
  await writeFile(file, Buffer.from(await res.arrayBuffer()));
  console.log("✓", rel);
}

async function main() {
  await loadImageResponse();
  for (const { dir, alt, ...props } of PAGES) {
    const base = join("app", dir);
    await save(join(base, "opengraph-image.png"), await renderOgImage(props));
    await writeFile(join(ROOT, base, "opengraph-image.alt.txt"), alt);
  }
  await save("app/icon.png", await renderBrandIcon(32, 8));
  await save("app/apple-icon.png", await renderBrandIcon(180, 0));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
