export type ProjectCategory = "Web" | "Mobile" | "SaaS" | "AI";

export const PROJECT_CATEGORIES: ProjectCategory[] = ["Web", "Mobile", "SaaS", "AI"];

export type Project = {
  title: string;
  description: string;
  tags: string[];
  category: ProjectCategory;
  href: string;
  image?: string;
  imageAlt: string;
  featured?: boolean;
};

function shot(url: string): string {
  return `https://s.wordpress.com/mshots/v1/${encodeURIComponent(url)}?w=1280`;
}

/** Liste statique : données initiales et secours si la base Neon est indisponible.
 *  Les projets se gèrent désormais depuis /admin/projects (table portfolio_projects). */
export const projects: Project[] = [
  {
    title: "AIverse",
    description:
      "Reference directory of AI tools: instant search, advanced filters, interactive 3D globe, community upvotes, submissions, and an admin dashboard — so anyone can find the right tool in under 30 seconds.",
    tags: ["React", "TypeScript", "Vite", "Supabase"],
    category: "SaaS",
    href: "https://aiverse-tawny.vercel.app",
    image: shot("https://aiverse-tawny.vercel.app"),
    imageAlt: "AIverse — directory of AI tools",
    featured: true,
  },
  {
    title: "Track'm",
    description:
      "Premium personal task manager with collaboration: boards, drag-and-drop workflows, auth, and a dark, focused workspace built for daily execution.",
    tags: ["React", "TypeScript", "Vite", "shadcn/ui"],
    category: "SaaS",
    href: "https://taskm-indol.vercel.app",
    image: shot("https://taskm-indol.vercel.app"),
    imageAlt: "Track'm — collaborative task manager",
    featured: true,
  },
  {
    title: "FitAI Coach",
    description:
      "Mobile-first fitness and nutrition coach: personalized macros, workout programs, food journal, progress stats, and an AI conversational assistant.",
    tags: ["Next.js", "TypeScript", "Supabase", "AI"],
    category: "AI",
    href: "https://fitflow-blond-kappa.vercel.app",
    image: shot("https://fitflow-blond-kappa.vercel.app"),
    imageAlt: "FitAI Coach — AI fitness and nutrition app",
    featured: true,
  },
  {
    title: "MB Retouch Academy",
    description:
      "Online training platform for photo retouching — manage, deliver, and track digital courses for students and administrators.",
    tags: ["React", "TypeScript", "Tailwind CSS", "Supabase"],
    category: "Web",
    href: "https://retouchacademy.vercel.app/",
    image: "https://retouchacademy.vercel.app/og.jpg",
    imageAlt: "MB Retouch Academy",
  },
  {
    title: "LEY Beauty",
    description:
      "Luxury braiding salon site for Okinawa: signature styles, pricing, gallery, testimonials, and a booking-ready experience with Open Graph imagery.",
    tags: ["Next.js", "TypeScript", "Supabase", "Resend"],
    category: "Web",
    href: "https://ley-beauty.vercel.app",
    image: "https://ley-beauty.vercel.app/og.jpg",
    imageAlt: "LEY Beauty — luxury braiding salon",
  },
  {
    title: "Say It",
    description:
      "Live TikTok dedication platform — submit a shout-out before Saturday’s 10pm ET show, with countdown, admin moderation, and a Neon-backed database.",
    tags: ["Next.js", "Drizzle", "Neon", "TypeScript"],
    category: "SaaS",
    href: "https://sayit-red.vercel.app",
    image: shot("https://sayit-red.vercel.app"),
    imageAlt: "Say It — live dedication platform",
  },
  {
    title: "Nvoice",
    description:
      "Clean invoice generator: create, customize, and download professional PDF invoices in the browser — no account required.",
    tags: ["HTML5", "CSS3", "JavaScript", "jsPDF"],
    category: "Web",
    href: "https://nvoice-gamma.vercel.app",
    image: shot("https://nvoice-gamma.vercel.app"),
    imageAlt: "Nvoice — invoice generator",
  },
  {
    title: "CryptoWeb3",
    description:
      "Web3 trading dashboard: live pair charts, leverage and margin controls, and a degen-style interface for watching positions in real time.",
    tags: ["React", "TypeScript", "Vite", "Recharts"],
    category: "Web",
    href: "https://cryptoweb3.vercel.app/",
    image: shot("https://cryptoweb3.vercel.app/"),
    imageAlt: "CryptoWeb3 trading dashboard",
  },
  {
    title: "ГрузЧек",
    description:
      "Moscow movers and labor marketplace: demolition, packing, AC install, metal haul-away — map, quote form, testimonials, and EmailJS lead capture.",
    tags: ["React", "TypeScript", "Leaflet", "EmailJS"],
    category: "Web",
    href: "https://gruztchik.vercel.app",
    image: "https://gruztchik.vercel.app/assets/demont-fTIQSe6t.jpg",
    imageAlt: "ГрузЧек — professional movers in Moscow",
  },
  {
    title: "leBREKER customz",
    description:
      "Premium custom sneaker store: product catalog, persistent cart, WhatsApp ordering, a custom-pair request form with image uploads, and a full admin dashboard for orders and requests.",
    tags: ["Next.js", "TypeScript", "Neon", "Drizzle"],
    category: "Web",
    href: "https://www.lebrekercostomz.com/",
    image: "https://www.lebrekercostomz.com/images/brand/og.jpg",
    imageAlt: "leBREKER customz — premium custom sneakers",
  },
  {
    title: "KONEKTflow",
    description:
      "Premium coming-soon landing page with an animated hero and an email waitlist stored in Neon Postgres.",
    tags: ["Next.js", "TypeScript", "Framer Motion", "Neon"],
    category: "Web",
    href: "https://konektflow.vercel.app",
    image: "https://www.konektflow.com/og-image.jpg",
    imageAlt: "KONEKTflow — coming soon",
  },
  {
    title: "Ashley Charles",
    description:
      "Portfolio site for a UGC creator: lifestyle, travel and beauty work, services (UGC video, product photography, voiceover), multilingual campaigns, and a contact form.",
    tags: ["React", "TanStack Start", "Tailwind CSS", "Resend"],
    category: "Web",
    href: "https://www.ashleycharles.online/",
    image: "https://www.ashleycharles.online/og-image.png",
    imageAlt: "Ashley Charles — UGC creator for lifestyle, travel and beauty brands",
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

export const projectCategories: Array<"All" | ProjectCategory> = [
  "All",
  "Web",
  "Mobile",
  "SaaS",
  "AI",
];
