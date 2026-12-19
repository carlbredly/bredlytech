"use client";

import { useRef, MouseEvent } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Globe,
  Smartphone,
  LayoutDashboard,
  BrainCircuit,
  Paintbrush,
  ArrowUpRight,
  LucideIcon,
} from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  Globe,
  Smartphone,
  LayoutDashboard,
  BrainCircuit,
  Paintbrush,
};

interface BentoTileProps {
  iconName: string;
  title: string;
  description: string;
  tag: string;
  href: string;
  featured?: boolean;
  index?: number;
}

function BentoTile({
  iconName,
  title,
  description,
  tag,
  href,
  featured = false,
  index = 0,
}: BentoTileProps) {
  const glowRef = useRef<HTMLDivElement>(null);
  const Icon = iconMap[iconName] ?? Globe;

  const handleMouseMove = (e: MouseEvent<HTMLAnchorElement>) => {
    const glow = glowRef.current;
    if (!glow) return;
    const rect = e.currentTarget.getBoundingClientRect();
    glow.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
    glow.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className={featured ? "md:col-span-2" : ""}
    >
      <Link
        href={href}
        onMouseMove={handleMouseMove}
        className={`bento-card card card-hover group h-full min-h-[240px] p-7 md:p-8 overflow-hidden flex flex-col ${
          featured
            ? "!bg-[linear-gradient(135deg,rgba(59,130,246,0.18),rgba(139,92,246,0.14)_50%,rgba(255,122,69,0.08))]"
            : ""
        }`}
      >
        {/* Radial mouse-follow glow */}
        <div ref={glowRef} className="bento-glow" aria-hidden="true" />

        {/* Featured dot grid */}
        {featured && (
          <div
            className="dot-grid absolute inset-0 pointer-events-none opacity-60 [mask-image:radial-gradient(ellipse_60%_80%_at_100%_0%,black,transparent)]"
            aria-hidden="true"
          />
        )}

        <div className="relative flex items-start justify-between gap-4 mb-6">
          <div className="icon-tile">
            <Icon size={20} strokeWidth={1.75} />
          </div>
          <span
            className={`font-mono text-[10px] tracking-widest uppercase px-2.5 py-1 rounded-full border ${
              featured
                ? "text-bg border-transparent bg-[#D9F99D] font-semibold"
                : "text-dim border-edge"
            }`}
          >
            {tag}
          </span>
        </div>

        <h3
          className={`relative font-display font-semibold text-snow tracking-[-0.03em] mb-2.5 ${
            featured ? "text-2xl md:text-3xl" : "text-xl"
          }`}
        >
          {title}
        </h3>

        <p
          className={`relative font-sans text-muted leading-relaxed ${
            featured ? "text-base max-w-md" : "text-sm"
          }`}
        >
          {description}
        </p>

        <div className="relative mt-auto pt-6 flex items-center gap-1.5 font-sans text-sm font-medium text-dim group-hover:text-snow transition-colors duration-300">
          Learn more
          <ArrowUpRight
            size={15}
            className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300"
          />
        </div>
      </Link>
    </motion.div>
  );
}

// Data defined here to avoid server→client function-ref issues
const tiles: BentoTileProps[] = [
  {
    iconName: "BrainCircuit",
    title: "AI Solutions",
    href: "/services#ai",
    description:
      "Custom LLM integrations, RAG pipelines, and intelligent automation that give your product an unfair advantage.",
    tag: "Featured",
    featured: true,
  },
  {
    iconName: "Globe",
    title: "Web Development",
    href: "/services#web",
    description:
      "High-performance web apps built for scale, speed, and conversion.",
    tag: "Core",
  },
  {
    iconName: "Smartphone",
    title: "Mobile Apps",
    href: "/services#mobile",
    description:
      "Cross-platform experiences that feel native on iOS and Android.",
    tag: "Core",
  },
  {
    iconName: "LayoutDashboard",
    title: "SaaS Development",
    href: "/services#saas",
    description:
      "End-to-end SaaS with multi-tenancy, billing, and infrastructure built to grow.",
    tag: "Core",
  },
  {
    iconName: "Paintbrush",
    title: "UI/UX Design",
    href: "/services#design",
    description:
      "Editorial design systems that communicate trust and sophistication.",
    tag: "Core",
  },
];

export default function ServiceBento() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {tiles.map((tile, i) => (
        <BentoTile key={tile.title} {...tile} index={i} />
      ))}
    </div>
  );
}
