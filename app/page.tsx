import type { Metadata } from "next";
import Link from "next/link";
import {
  CheckCircle,
  Layers,
  Rocket,
  ArrowRight,
} from "lucide-react";
import Hero from "@/components/Hero";
import ServiceBento from "@/components/ServiceBento";
import ProjectCard from "@/components/ProjectCard";
import ScrollReveal from "@/components/ScrollReveal";
import { pageMetadata } from "@/lib/seo";
import { getFeaturedProjects } from "@/lib/portfolio";

export const metadata: Metadata = {
  // Titre complet sans le gabarit « | Bredly Technologies ».
  ...pageMetadata({
    title: "Bredly Technologies LLC — Software & AI Agency",
    description:
      "We build powerful software and AI solutions for modern businesses. Custom web apps, SaaS platforms, and digital experiences that scale.",
    path: "",
    shareTitle: "Bredly Technologies LLC — Software & AI Agency",
    shareDescription:
      "Custom web apps, SaaS platforms, and digital experiences that scale.",
  }),
  title: { absolute: "Bredly Technologies LLC — Software & AI Agency" },
};

const whyUs = [
  {
    icon: CheckCircle,
    title: "Quality Craftsmanship",
    body: "We don\u2019t ship mediocre work. Every line of code and every pixel is deliberate, tested, and built to last for years.",
  },
  {
    icon: Layers,
    title: "Built to Scale",
    body: "Architecture that grows with your business \u2014 from first user to enterprise scale, without a painful rewrite.",
  },
  {
    icon: Rocket,
    title: "Fast Turnaround",
    body: "From concept to launch, we move fast. Execution velocity is our most powerful competitive advantage.",
  },
];

export const revalidate = 300;

export default async function HomePage() {
  const projects = await getFeaturedProjects();
  return (
    <>
      {/* ── Hero ──────────────────────────────────────────── */}
      <Hero />

      {/* ── Services Bento ────────────────────────────────── */}
      <section
        className="py-24 md:py-32 px-6 lg:px-8"
        aria-labelledby="services-heading"
      >
        <div className="max-w-8xl mx-auto">
          <ScrollReveal className="mb-12 md:mb-16 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <span className="eyebrow mb-5">What We Do</span>
              <h2
                id="services-heading"
                className="font-display font-semibold text-snow leading-[1.05] tracking-[-0.04em] max-w-xl"
                style={{ fontSize: "clamp(2rem, 4.5vw, 3.25rem)" }}
              >
                Five disciplines, <span className="text-gradient">one obsession.</span>
              </h2>
            </div>
            <Link href="/services" className="btn-ghost group self-start md:self-auto">
              All services
              <ArrowRight
                size={14}
                className="group-hover:translate-x-1 transition-transform duration-200"
              />
            </Link>
          </ScrollReveal>

          <ServiceBento />
        </div>
      </section>

      {/* ── Why Choose Us ─────────────────────────────────── */}
      <section
        className="relative isolate overflow-hidden py-24 md:py-32 px-6 lg:px-8 border-y border-white/[0.06] bg-[radial-gradient(60%_50%_at_50%_0%,rgba(59,130,246,0.12),transparent)]"
        aria-labelledby="why-heading"
      >
        <div className="max-w-8xl mx-auto">
          <ScrollReveal className="mb-12 md:mb-16 text-center flex flex-col items-center">
            <span className="eyebrow mb-5">Our Approach</span>
            <h2
              id="why-heading"
              className="font-display font-semibold text-snow leading-[1.05] tracking-[-0.04em] max-w-2xl"
              style={{ fontSize: "clamp(2rem, 4.5vw, 3.25rem)" }}
            >
              Why teams choose <span className="text-gradient">Bredly.</span>
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {whyUs.map(({ icon: Icon, title, body }, i) => (
              <ScrollReveal key={title} delay={i * 0.08}>
                <div className="card card-hover h-full p-8">
                  <div className="icon-tile mb-6">
                    <Icon size={18} strokeWidth={1.75} />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-snow mb-2.5 tracking-[-0.02em]">
                    {title}
                  </h3>
                  <p className="font-sans text-sm text-muted leading-relaxed">
                    {body}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured Projects ──────────────────────────────── */}
      <section
        className="py-24 md:py-32 px-6 lg:px-8"
        aria-labelledby="projects-heading"
      >
        <div className="max-w-8xl mx-auto">
          <ScrollReveal className="mb-12 md:mb-16 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <span className="eyebrow mb-5">Selected Work</span>
              <h2
                id="projects-heading"
                className="font-display font-semibold text-snow leading-[1.05] tracking-[-0.04em]"
                style={{ fontSize: "clamp(2rem, 4.5vw, 3.25rem)" }}
              >
                Projects we&apos;re <span className="text-gradient">proud of.</span>
              </h2>
            </div>
            <Link href="/portfolio" className="btn-ghost group self-start md:self-auto">
              Full portfolio
              <ArrowRight
                size={14}
                className="group-hover:translate-x-1 transition-transform duration-200"
              />
            </Link>
          </ScrollReveal>

          {/* Mobile : carrousel horizontal ; tablette/desktop : grille */}
          <div
            className="-mx-6 px-6 flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden md:mx-0 md:px-0 md:pb-0 md:grid md:grid-cols-2 lg:grid-cols-3 md:overflow-visible"
            role="list"
            aria-label="Featured projects"
          >
            {projects.map((project, i) => (
              <ProjectCard
                key={project.title}
                {...project}
                index={i}
                flexItemSizing
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── Final CTA ──────────────────────────────────────── */}
      <section className="px-4 md:px-6 lg:px-8 pb-24 md:pb-32" aria-labelledby="cta-heading">
        <ScrollReveal>
          <div className="relative isolate max-w-8xl mx-auto overflow-hidden rounded-[2rem] border border-white/10 bg-[linear-gradient(135deg,#0B1530_0%,#1E3A8A_50%,#4C1D95_85%,#7A2E3A_115%)] px-6 py-20 md:py-28 text-center shadow-[0_30px_80px_-30px_rgba(37,99,235,0.55)]">
            {/* Décor */}
            <div
              className="absolute inset-0 -z-10 opacity-40 [background-image:radial-gradient(rgba(255,255,255,0.18)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_60%_70%_at_50%_0%,black,transparent)]"
              aria-hidden="true"
            />
            <div
              className="absolute -top-40 left-1/2 -z-10 h-80 w-[40rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(96,165,250,0.45),transparent)]"
              aria-hidden="true"
            />

            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-blue-200/80 mb-5">
              Next Step
            </p>
            <h2
              id="cta-heading"
              className="font-display font-semibold text-white leading-[1.05] tracking-[-0.04em] mb-5 max-w-3xl mx-auto"
              style={{ fontSize: "clamp(2.25rem, 5.5vw, 4.25rem)" }}
            >
              Ready to build something great?
            </h2>
            <p className="font-sans text-lg text-blue-100/75 mb-10">
              Let&apos;s turn your idea into a product.
            </p>
            <Link
              href="/contact"
              className="btn-shimmer group inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-white text-bg font-sans font-semibold text-base shadow-[0_10px_30px_-10px_rgba(0,0,0,0.5)] hover:bg-blue-50 transition-colors duration-200"
            >
              Start Your Project
              <ArrowRight
                size={16}
                className="group-hover:translate-x-1 transition-transform duration-200"
              />
            </Link>
          </div>
        </ScrollReveal>
      </section>
    </>
  );
}
