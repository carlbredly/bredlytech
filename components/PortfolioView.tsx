"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ProjectCard from "@/components/ProjectCard";
import ScrollReveal from "@/components/ScrollReveal";
import {
  projectCategories,
  type Project,
  type ProjectCategory,
} from "@/lib/projects";

type Category = "All" | ProjectCategory;

export default function PortfolioView({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState<Category>("All");

  // Masque les catégories sans projet (évite un filtre qui mène à une grille vide)
  const categories = projectCategories.filter(
    (c) => c === "All" || projects.some((p) => p.category === c)
  );

  const filtered =
    active === "All"
      ? projects
      : projects.filter((p) => p.category === active);

  return (
    <>
      {/* ── Page Header ───────────────────────────────────── */}
      <section
        className="pt-40 pb-16 px-6 lg:px-8"
        aria-labelledby="portfolio-title"
      >
        <div className="max-w-8xl mx-auto">
          <ScrollReveal>
            <span className="eyebrow mb-6">Selected Work</span>
            <h1
              id="portfolio-title"
              className="font-display font-semibold text-snow leading-[1.02]"
              style={{
                fontSize: "clamp(2.75rem, 7vw, 5.5rem)",
                letterSpacing: "-0.04em",
              }}
            >
              Our Work
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={0.15}>
            <p className="mt-6 font-sans text-lg text-muted max-w-xl leading-[1.75]">
              A curated selection across industries and disciplines. Every
              product built with precision and purpose.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* ── Filter Bar ────────────────────────────────────── */}
      <section
        className="pb-12 px-6 lg:px-8"
        aria-label="Filter by category"
      >
        <div className="max-w-8xl mx-auto">
          <ScrollReveal>
            <div
              className="inline-flex max-w-full flex-wrap gap-1 rounded-full border border-edge bg-surface p-1 shadow-card"
              role="group"
              aria-label="Project category filters"
            >
              {categories.map((cat) => {
                const isActive = active === cat;
                const count =
                  cat === "All"
                    ? projects.length
                    : projects.filter((p) => p.category === cat).length;
                return (
                  <button
                    key={cat}
                    onClick={() => setActive(cat)}
                    aria-pressed={isActive}
                    className={`relative font-sans text-sm font-medium px-4 py-2 rounded-full transition-colors duration-200 ${
                      isActive ? "text-white" : "text-muted hover:text-snow"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="portfolio-filter"
                        className="absolute inset-0 rounded-full bg-gradient-to-b from-[#3B7BF5] to-accent shadow-glow"
                        transition={{ type: "spring", stiffness: 400, damping: 34 }}
                      />
                    )}
                    <span className="relative">
                      {cat}
                      <span
                        className={`ml-1.5 text-xs ${isActive ? "text-white/70" : "text-dim"}`}
                      >
                        {count}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ── Projects Grid ─────────────────────────────────── */}
      <section className="pb-[120px] px-6 lg:px-8">
        <div className="max-w-8xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
            >
              {filtered.map((project, i) => (
                <ProjectCard
                  key={project.title}
                  {...project}
                  index={i}
                />
              ))}
            </motion.div>
          </AnimatePresence>

          {filtered.length === 0 && (
            <div className="flex items-center justify-center py-24">
              <p className="font-sans text-muted">
                No projects in this category yet.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────────── */}
      <div className="gradient-divider mx-6 lg:mx-8" />
      <section className="py-[120px] px-6 lg:px-8 text-center">
        <div className="max-w-2xl mx-auto">
          <ScrollReveal>
            <h2
              className="font-display font-semibold text-snow mb-5"
              style={{
                fontSize: "clamp(2rem, 5vw, 4rem)",
                letterSpacing: "-0.04em",
              }}
            >
              Want to see your project here?
            </h2>
            <p className="font-sans text-muted mb-10">
              Let&apos;s build something worth showcasing.
            </p>
            <a
              href="/contact"
              className="btn-primary btn-shimmer group !px-8 !py-4 !text-base"
            >
              Start a Conversation
              <span className="group-hover:translate-x-1 transition-transform duration-200">
                →
              </span>
            </a>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
