import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#05060B",
        surface: "#0B0E17",
        edge: "#1C2131",
        accent: {
          DEFAULT: "#3B82F6",
          glow: "#60A5FA",
          2: "#8B5CF6",
        },
        warm: "#FF7A45",
        snow: "#F4F6FB",
        muted: "#9AA3B5",
        dim: "#5E6679",
      },
      fontFamily: {
        display: ["var(--font-inter-tight)", "var(--font-inter)", "system-ui", "sans-serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains)", "ui-monospace", "monospace"],
      },
      maxWidth: {
        "8xl": "1280px",
      },
      opacity: {
        "8": "0.08",
      },
      letterSpacing: {
        tight: "-0.03em",
        tighter: "-0.04em",
      },
      boxShadow: {
        card: "inset 0 1px 0 rgba(255,255,255,0.06), 0 20px 50px -20px rgba(0,0,0,0.6)",
        "card-hover":
          "inset 0 1px 0 rgba(255,255,255,0.08), 0 24px 60px -16px rgba(59,130,246,0.35)",
        glow: "0 8px 30px -6px rgba(59,130,246,0.55)",
      },
      animation: {
        "mesh-1": "mesh1 16s ease-in-out infinite",
        "mesh-2": "mesh2 20s ease-in-out infinite",
        "mesh-3": "mesh3 24s ease-in-out infinite",
        marquee: "marquee 40s linear infinite",
        shimmer: "shimmer 0.7s ease-out forwards",
        "fade-up": "fadeUp 0.6s ease-out forwards",
        float: "float 6s ease-in-out infinite",
        "float-slow": "float 9s ease-in-out infinite",
      },
      keyframes: {
        mesh1: {
          "0%, 100%": { transform: "translate(0%, 0%)" },
          "33%": { transform: "translate(8%, -8%)" },
          "66%": { transform: "translate(-4%, 6%)" },
        },
        mesh2: {
          "0%, 100%": { transform: "translate(0%, 0%)" },
          "33%": { transform: "translate(-6%, 10%)" },
          "66%": { transform: "translate(10%, -4%)" },
        },
        mesh3: {
          "0%, 100%": { transform: "translate(0%, 0%)" },
          "50%": { transform: "translate(4%, 4%)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        shimmer: {
          from: { backgroundPosition: "-200% 0" },
          to: { backgroundPosition: "200% 0" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        fadeUp: {
          from: { opacity: "0", transform: "translateY(20px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      transitionTimingFunction: {
        expo: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
