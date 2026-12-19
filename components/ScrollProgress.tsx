"use client";

import { useScroll, motion } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-accent to-accent-2 z-[300] origin-left"
      style={{ scaleX: scrollYProgress }}
      aria-hidden="true"
    />
  );
}
