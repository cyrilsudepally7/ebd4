"use client";

import { motion } from "framer-motion";

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
  whiteText?: boolean;
}

export default function SectionHeader({ title, subtitle, centered = true, whiteText = false }: SectionHeaderProps) {
  const textColor = whiteText ? "text-white" : "text-foreground";
  const subtitleColor = whiteText ? "text-white/90" : "text-foreground-muted";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={`mb-12 ${centered ? "text-center" : ""}`}
    >
      <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${textColor}`}>{title}</h2>
      {subtitle && (
        <p className={`text-lg ${subtitleColor} max-w-3xl mx-auto`}>{subtitle}</p>
      )}
    </motion.div>
  );
}
