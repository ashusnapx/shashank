"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  glassmorphic?: boolean;
  hoverable?: boolean;
  glowColor?: "green" | "amber" | "blue";
}

export default function Card({
  children,
  className = "",
  glassmorphic = true,
  hoverable = true,
  glowColor = "green",
}: CardProps) {
  const glowColors = {
    green: "hover:shadow-[0_0_30px_rgba(0,255,159,0.15)]",
    amber: "hover:shadow-[0_0_30px_rgba(255,184,108,0.15)]",
    blue: "hover:shadow-[0_0_30px_rgba(88,166,255,0.15)]",
  };

  const baseStyles = `
    rounded-xl p-6
    ${glassmorphic ? "bg-[rgba(21,27,35,0.7)] backdrop-blur-xl border border-white/[0.08]" : "bg-[#151b23]"}
    transition-all duration-300
  `;

  const hoverStyles =
    hoverable ?
      `${glowColors[glowColor]} hover:border-white/[0.15] hover:-translate-y-1`
    : "";

  return (
    <motion.div
      className={`${baseStyles} ${hoverStyles} ${className}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5 }}
    >
      {children}
    </motion.div>
  );
}
