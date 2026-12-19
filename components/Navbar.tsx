"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";

const navLinks = [
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

function Logo() {
  return (
    <Link
      href="/"
      className="group flex items-center"
      aria-label="Bretech — Home"
    >
      <Image
        src="/logo-bretech.png"
        alt="Bretech"
        width={325}
        height={53}
        priority
        className="h-[18px] w-auto brightness-0 invert group-hover:opacity-70 transition-opacity duration-200"
      />
    </Link>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on navigation
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Lock body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 inset-x-0 z-50 px-4 pt-3 md:pt-4"
      >
        <div
          className={`mx-auto grid grid-cols-[1fr_auto] md:grid-cols-[1fr_auto_1fr] h-14 items-center rounded-full pl-4 pr-2 md:pl-5 transition-all duration-500 ${
            scrolled || menuOpen
              ? "max-w-6xl bg-bg/60 backdrop-blur-xl border border-white/10 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.7)]"
              : "max-w-8xl bg-transparent border border-transparent"
          }`}
        >
          <Logo />

          {/* Desktop Navigation — pilule de verre centrée */}
          <nav
            className="hidden md:flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] p-1 backdrop-blur-xl"
            aria-label="Primary navigation"
          >
            {navLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative px-4 py-1.5 rounded-full font-sans text-sm font-medium transition-colors duration-200 ${
                    active ? "text-snow" : "text-muted hover:text-snow"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]"
                      transition={{ type: "spring", stiffness: 400, damping: 34 }}
                    />
                  )}
                  <span className="relative">{link.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex justify-end">
            <Link href="/contact" className="btn-primary !py-2.5 !px-5 !text-sm group">
              Start a Project
              <ArrowRight
                size={14}
                className="group-hover:translate-x-0.5 transition-transform duration-200"
              />
            </Link>
          </div>

          {/* Mobile — animated hamburger */}
          <button
            onClick={() => setMenuOpen((v) => !v)}
            className="md:hidden justify-self-end relative w-10 h-10 flex items-center justify-center rounded-full hover:bg-white/5 transition-colors"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            <span
              className={`absolute block h-[1.5px] w-5 rounded-full bg-snow transition-all duration-300 ${
                menuOpen ? "rotate-45" : "-translate-y-1.5"
              }`}
            />
            <span
              className={`absolute block h-[1.5px] rounded-full bg-snow transition-all duration-300 ${
                menuOpen ? "w-0 opacity-0" : "w-5 opacity-100"
              }`}
            />
            <span
              className={`absolute block h-[1.5px] w-5 rounded-full bg-snow transition-all duration-300 ${
                menuOpen ? "-rotate-45" : "translate-y-1.5"
              }`}
            />
          </button>
        </div>
      </motion.header>

      {/* Mobile Full-Screen Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            key="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 bg-bg/95 backdrop-blur-xl flex flex-col px-6 pt-28 pb-10"
            aria-label="Mobile navigation"
          >
            <nav className="flex flex-col gap-2">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 0.05 + i * 0.05,
                    duration: 0.45,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  <Link
                    href={link.href}
                    className={`flex items-center justify-between py-4 border-b border-edge font-display text-3xl font-semibold tracking-tight transition-colors duration-200 ${
                      pathname === link.href
                        ? "text-accent"
                        : "text-snow hover:text-accent"
                    }`}
                  >
                    {link.label}
                    <ArrowRight size={20} className="text-dim" />
                  </Link>
                </motion.div>
              ))}
            </nav>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="mt-10"
            >
              <Link href="/contact" className="btn-primary w-full !py-4 !text-base">
                Start a Project
                <ArrowRight size={16} />
              </Link>
            </motion.div>

            <p className="mt-auto text-center font-mono text-[11px] text-dim tracking-widest uppercase">
              Bredly Technologies LLC
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
