"use client";

import { useEffect, useRef, type ReactNode } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowDown,
  ArrowUpRight,
  Globe,
  Smartphone,
  BrainCircuit,
  LayoutDashboard,
  Paintbrush,
  MousePointer2,
  Sparkle,
  type LucideIcon,
} from "lucide-react";
import MeshBackground from "./MeshBackground";

// ── Magnetic CTA (raf pour limiter getBoundingClientRect) ───
interface MagneticLinkProps {
  href: string;
  children: ReactNode;
  className?: string;
}

function MagneticLink({ href, children, className = "" }: MagneticLinkProps) {
  const ref = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let rafId = 0;
    let lastEvent: MouseEvent | null = null;

    const apply = () => {
      rafId = 0;
      if (!lastEvent) return;
      const e = lastEvent;
      lastEvent = null;
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width / 2) * 0.28;
      const y = (e.clientY - rect.top - rect.height / 2) * 0.28;
      el.style.transform = `translate(${x}px, ${y}px)`;
    };

    const handleMove = (e: MouseEvent) => {
      lastEvent = e;
      if (!rafId) rafId = requestAnimationFrame(apply);
    };

    const handleLeave = () => {
      lastEvent = null;
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      el.style.transform = "translate(0, 0)";
    };

    el.addEventListener("mousemove", handleMove);
    el.addEventListener("mouseleave", handleLeave);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      el.removeEventListener("mousemove", handleMove);
      el.removeEventListener("mouseleave", handleLeave);
    };
  }, []);

  return (
    <Link
      ref={ref}
      href={href}
      className={className}
      style={{
        transition:
          "transform 0.4s cubic-bezier(0.16,1,0.3,1), box-shadow 0.2s, filter 0.2s",
      }}
    >
      {children}
    </Link>
  );
}

// ── Word-by-word text reveal ─────────────────────────────────
interface WordRevealProps {
  text: string;
  startDelay?: number;
  className?: string;
  wordClassName?: string;
}

function WordReveal({
  text,
  startDelay = 0,
  className = "",
  wordClassName = "",
}: WordRevealProps) {
  const words = text.split(" ");
  return (
    <span className={`inline ${className}`} aria-label={text}>
      {words.map((word, i) => (
        <motion.span
          key={`${word}-${i}`}
          aria-hidden="true"
          initial={{ opacity: 0, y: 22, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{
            delay: startDelay + i * 0.05,
            duration: 0.7,
            ease: [0.16, 1, 0.3, 1],
          }}
          className={`inline-block mr-[0.22em] last:mr-0 ${wordClassName}`}
        >
          {word}
        </motion.span>
      ))}
    </span>
  );
}

const trustedBy = ["AIverse", "Faynme", "Nvoice", "NyouzRadio", "Gruztchik Co"];

const ease = [0.16, 1, 0.3, 1] as const;

// ── Cartes de services en éventail ───────────────────────────
interface FanCard {
  title: string;
  subtitle: string;
  href: string;
  icon: LucideIcon;
  gradient: string;
  rotate: number;
  y: number;
  center?: boolean;
  outer?: boolean;
}

const fanCards: FanCard[] = [
  {
    title: "Web",
    subtitle: "Next.js · React",
    href: "/services#web",
    icon: Globe,
    gradient: "linear-gradient(160deg,#7C6CF0 0%,#4430B8 60%,#24186E 100%)",
    rotate: -11,
    y: 56,
    outer: true,
  },
  {
    title: "Mobile",
    subtitle: "iOS · Android",
    href: "/services#mobile",
    icon: Smartphone,
    gradient: "linear-gradient(160deg,#FF8A7A 0%,#E2456A 60%,#8E1F45 100%)",
    rotate: -5,
    y: 20,
  },
  {
    title: "AI Solutions",
    subtitle: "LLM · RAG · Agents",
    href: "/services#ai",
    icon: BrainCircuit,
    gradient: "linear-gradient(160deg,#3FD4F0 0%,#1593C4 55%,#0B4F84 100%)",
    rotate: 0,
    y: 0,
    center: true,
  },
  {
    title: "SaaS",
    subtitle: "Billing · Multi-tenant",
    href: "/services#saas",
    icon: LayoutDashboard,
    gradient: "linear-gradient(160deg,#9AF08A 0%,#2FB45A 60%,#11643A 100%)",
    rotate: 5,
    y: 20,
  },
  {
    title: "Design",
    subtitle: "UI · UX · Systems",
    href: "/services#design",
    icon: Paintbrush,
    gradient: "linear-gradient(160deg,#6E8BFF 0%,#3550E0 60%,#1A2690 100%)",
    rotate: 11,
    y: 56,
    outer: true,
  },
];

function ServiceFan() {
  return (
    <div className="relative mx-auto mt-16 md:mt-20 h-[300px] md:h-[400px] w-full max-w-6xl">
      <div className="absolute inset-x-0 top-0 flex items-start justify-center">
        {fanCards.map((card, i) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 120, rotate: 0 }}
              animate={{ opacity: 1, y: card.y, rotate: card.rotate }}
              transition={{ delay: 0.9 + Math.abs(i - 2) * 0.08, duration: 1, ease }}
              className={`relative -mx-5 md:-mx-4 ${card.outer ? "hidden md:block" : ""} ${
                card.center ? "z-20" : card.outer ? "z-0" : "z-10"
              }`}
            >
              <Link
                href={card.href}
                className={`group relative flex flex-col overflow-hidden rounded-[1.75rem] border border-white/15 p-5 md:p-6 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.8)] transition-transform duration-500 ease-expo hover:-translate-y-3 ${
                  card.center
                    ? "w-[200px] h-[300px] md:w-[270px] md:h-[380px]"
                    : "w-[170px] h-[260px] md:w-[235px] md:h-[340px]"
                }`}
                style={{ background: card.gradient }}
              >
                {/* reflet */}
                <span
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_60%_at_20%_0%,rgba(255,255,255,0.35),transparent_55%)]"
                  aria-hidden="true"
                />
                <span className="relative font-display text-xl md:text-2xl font-bold tracking-[-0.03em] text-white">
                  {card.title}
                </span>
                <span className="relative mt-1 font-sans text-xs md:text-[13px] text-white/75">
                  {card.subtitle}
                </span>

                {card.center && (
                  <span className="absolute right-4 top-4 hidden md:inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 font-sans text-xs font-semibold text-bg shadow-lg">
                    Get started
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#D9F99D]">
                      <ArrowUpRight size={12} />
                    </span>
                  </span>
                )}

                <span className="relative mt-auto mb-6 flex items-center justify-center">
                  <span className="flex h-24 w-24 md:h-32 md:w-32 items-center justify-center rounded-[2rem] border border-white/30 bg-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.5),0_20px_40px_-10px_rgba(0,0,0,0.45)] backdrop-blur-md transition-transform duration-500 ease-expo group-hover:scale-110 group-hover:rotate-[-6deg]">
                    <Icon className="h-10 w-10 md:h-14 md:w-14 text-white drop-shadow-lg" strokeWidth={1.5} />
                  </span>
                </span>
              </Link>
            </motion.div>
          );
        })}
      </div>
      {/* fondu bas */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-28 bg-gradient-to-b from-transparent to-bg"
        aria-hidden="true"
      />
    </div>
  );
}

// ── Étiquette curseur flottante ──────────────────────────────
function CursorTag({
  label,
  color,
  className,
  flip = false,
  delay = 0,
}: {
  label: string;
  color: string;
  className: string;
  flip?: boolean;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 0.6, ease }}
      className={`absolute hidden lg:flex items-start gap-1 ${flip ? "flex-row-reverse" : ""} ${className}`}
      aria-hidden="true"
    >
      <span className="cursor-tag mt-4" style={{ background: color }}>
        {label}
      </span>
      <MousePointer2
        size={20}
        className={flip ? "" : "-scale-x-100"}
        style={{ color, fill: color }}
      />
    </motion.div>
  );
}

// ── Hero ─────────────────────────────────────────────────────
export default function Hero() {
  return (
    <section
      className="noise relative isolate flex flex-col items-center overflow-hidden pt-32 md:pt-40"
      aria-label="Hero"
    >
      {/* Lueurs animées */}
      <MeshBackground />

      {/* Très grand texte de marque en arrière-plan */}
      <div
        className="absolute inset-x-0 top-16 md:top-12 -z-10 flex justify-center overflow-hidden"
        aria-hidden="true"
      >
        <span className="text-giant" style={{ fontSize: "clamp(5rem, 22vw, 20rem)" }}>
          BRETECH
        </span>
      </div>

      {/* Grille légère */}
      <div
        className="absolute inset-0 -z-10 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage:
            "radial-gradient(ellipse 70% 55% at 50% 30%, black, transparent)",
          WebkitMaskImage:
            "radial-gradient(ellipse 70% 55% at 50% 30%, black, transparent)",
        }}
        aria-hidden="true"
      />

      {/* Étincelles */}
      {[
        "left-[12%] top-[30%]",
        "right-[14%] top-[22%]",
        "left-[22%] top-[58%]",
        "right-[24%] top-[52%]",
      ].map((pos) => (
        <Sparkle
          key={pos}
          className={`absolute ${pos} -z-10 h-3 w-3 text-white/30 animate-float-slow`}
          aria-hidden="true"
        />
      ))}

      <div className="relative z-10 w-full max-w-5xl mx-auto px-6 lg:px-8 text-center">
        <CursorTag
          label="AI Engineer"
          color="#3FB8AF"
          className="-left-4 top-36"
          delay={1.2}
        />
        <CursorTag
          label="UI/UX"
          color="#FF6B6B"
          className="-right-2 top-60"
          flip
          delay={1.35}
        />

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
          className="mb-8 flex justify-center"
        >
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2.5 pl-1.5 pr-4 py-1.5 rounded-full glass font-sans text-[13px] text-muted hover:border-white/20 transition-colors"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D9F99D] px-2.5 py-0.5 text-[11px] font-semibold text-bg">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-600 opacity-60" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-600" />
              </span>
              Available
            </span>
            <span className="text-snow/80">Now accepting new clients</span>
            <ArrowRight
              size={13}
              className="text-dim group-hover:text-snow group-hover:translate-x-0.5 transition-all"
            />
          </Link>
        </motion.div>

        {/* Headline */}
        <h1
          className="font-display font-semibold leading-[1.02] tracking-[-0.045em] mb-7"
          style={{ fontSize: "clamp(2.6rem, 7vw, 5.75rem)" }}
        >
          <span className="block">
            <WordReveal text="We build software" startDelay={0.1} wordClassName="text-chrome" />
          </span>
          <span className="block">
            <WordReveal
              text="that scales."
              startDelay={0.3}
              wordClassName="text-gradient"
            />
          </span>
        </h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.65, ease }}
          className="font-sans text-lg md:text-xl text-muted max-w-xl mx-auto leading-relaxed mb-10"
        >
          Custom web apps, SaaS platforms, and AI-powered experiences for
          modern businesses.
        </motion.p>

        {/* CTA Row */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.75, duration: 0.65, ease }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-14"
        >
          <MagneticLink href="/contact" className="btn-primary btn-shimmer group !px-7 !py-3.5">
            Start a Project
            <ArrowRight
              size={15}
              className="group-hover:translate-x-1 transition-transform duration-200"
            />
          </MagneticLink>

          <Link href="/portfolio" className="btn-ghost !px-7 !py-3.5 group">
            View our work
            <ArrowDown
              size={15}
              className="text-muted group-hover:translate-y-0.5 transition-transform duration-200"
            />
          </Link>
        </motion.div>

        {/* Trusted-by row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.65 }}
          className="flex flex-col items-center gap-4"
        >
          <p className="font-mono text-[10px] text-dim tracking-[0.22em] uppercase">
            Trusted by teams at
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-3">
            {trustedBy.map((name) => (
              <span
                key={name}
                className="font-display text-base md:text-lg font-semibold tracking-tight text-snow/30 hover:text-snow/70 transition-colors duration-300"
              >
                {name}
              </span>
            ))}
          </div>
        </motion.div>
      </div>

      <ServiceFan />
    </section>
  );
}
