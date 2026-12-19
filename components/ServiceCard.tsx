"use client";

import { motion } from "framer-motion";
import {
  Globe,
  Smartphone,
  LayoutDashboard,
  BrainCircuit,
  Paintbrush,
  LucideIcon,
} from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  Globe,
  Smartphone,
  LayoutDashboard,
  BrainCircuit,
  Paintbrush,
};

interface ServiceCardProps {
  iconName: string;
  title: string;
  description: string;
  index?: number;
}

export default function ServiceCard({
  iconName,
  title,
  description,
  index = 0,
}: ServiceCardProps) {
  const Icon = iconMap[iconName] ?? Globe;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="card card-hover group h-full p-7">
        <div className="icon-tile mb-6">
          <Icon size={18} strokeWidth={1.75} />
        </div>
        <h3 className="font-display text-lg font-semibold text-snow mb-2.5 tracking-[-0.02em]">
          {title}
        </h3>
        <p className="font-sans text-sm text-muted leading-relaxed">
          {description}
        </p>
      </div>
    </motion.div>
  );
}
