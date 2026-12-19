"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

/** Domaine ou URL sans schéma → https://… pour que le clic ouvre bien le site externe. */
function resolveProjectHref(raw: string): string {
  const h = raw.trim();
  if (!h) return h;
  if (h.startsWith("/")) return h;
  if (/^https?:\/\//i.test(h)) return h;
  if (h.startsWith("//")) return `https:${h}`;
  return `https://${h}`;
}

function isInternalAppPath(href: string): boolean {
  return href.startsWith("/") && !href.startsWith("//");
}

interface ProjectCardProps {
  title: string;
  description: string;
  tags: string[];
  category: string;
  index?: number;
  disabled?: boolean;
  /** Cible du lien de la carte. */
  href?: string;
  image?: string;
  imageAlt?: string;
  /** Carte dans un carrousel horizontal mobile (page d'accueil). */
  flexItemSizing?: boolean;
}

export default function ProjectCard({
  title,
  description,
  tags,
  category,
  index = 0,
  disabled = false,
  href,
  image,
  imageAlt,
  flexItemSizing = false,
}: ProjectCardProps) {
  const resolvedHref = href && !disabled ? resolveProjectHref(href) : "";

  const content = (
    <>
      {/* Image area */}
      <div className="relative aspect-[16/10] overflow-hidden rounded-[1.1rem] bg-bg border border-edge/70">
        {image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={image}
            alt={imageAlt ?? title}
            className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 ease-expo group-hover:scale-[1.04]"
            loading="lazy"
          />
        ) : (
          <div className="absolute inset-0 dot-grid flex items-center justify-center">
            <span className="font-display text-7xl font-bold text-accent/15">
              {title.charAt(0)}
            </span>
          </div>
        )}

        {/* Voile + CTA au survol (desktop uniquement) */}
        {resolvedHref && (
          <div
            className="absolute inset-0 hidden md:flex items-end justify-start p-4 bg-gradient-to-t from-black/70 via-black/0 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            aria-hidden="true"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 font-sans text-xs font-semibold text-bg shadow-card translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
              View project
              <ArrowUpRight size={13} />
            </span>
          </div>
        )}

        {/* Category badge */}
        <span className="absolute top-3 left-3 font-mono text-[10px] tracking-widest uppercase text-snow bg-black/50 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/15">
          {category}
        </span>
      </div>

      {/* Card body */}
      <div className="flex flex-1 flex-col px-2 pt-5 pb-2">
        <div className="flex items-start justify-between gap-4 mb-2">
          <h3 className="font-display text-xl font-semibold text-snow tracking-[-0.02em] leading-tight group-hover:text-accent-glow transition-colors duration-200">
            {title}
          </h3>
          <span
            className={`flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-full border transition-all duration-300 ${
              resolvedHref
                ? "border-edge text-muted group-hover:border-white group-hover:bg-white group-hover:text-bg"
                : "border-edge/60 text-dim/50"
            }`}
            aria-hidden="true"
          >
            <ArrowUpRight size={14} />
          </span>
        </div>

        <p className="font-sans text-sm text-muted leading-relaxed line-clamp-2 mb-5">
          {description}
        </p>

        <div className="mt-auto flex flex-wrap gap-1.5">
          {tags.map((tag) => (
            <span
              key={tag}
              className="font-sans text-[11px] font-medium text-muted bg-white/[0.04] border border-white/10 px-2.5 py-1 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </>
  );

  const shellClass =
    "card card-hover group flex h-full flex-col p-2.5 overflow-hidden";

  return (
    <motion.article
      className={
        flexItemSizing
          ? "h-full w-[80vw] max-w-[320px] shrink-0 snap-start md:w-auto md:max-w-none md:shrink"
          : "h-full"
      }
      role={flexItemSizing ? "listitem" : undefined}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay: Math.min(index, 8) * 0.07, ease: [0.16, 1, 0.3, 1] }}
    >
      {resolvedHref ? (
        isInternalAppPath(resolvedHref) ? (
          <Link href={resolvedHref} className={shellClass} aria-label={`${title} — view project`}>
            {content}
          </Link>
        ) : (
          <a
            href={resolvedHref}
            target="_blank"
            rel="noopener noreferrer"
            className={shellClass}
            aria-label={`${title} — view project (opens in a new tab)`}
          >
            {content}
          </a>
        )
      ) : (
        <div className={shellClass}>{content}</div>
      )}
    </motion.article>
  );
}
