"use client";

import { motion } from "framer-motion";

interface BadgeProps {
  text: string;
  color?: "green" | "amber" | "blue" | "neutral";
  size?: "sm" | "md";
  interactive?: boolean;
}

export default function Badge({
  text,
  color = "neutral",
  size = "md",
  interactive = false,
}: BadgeProps) {
  const colors = {
    green: "bg-[#00ff9f]/10 text-[#00ff9f] border-[#00ff9f]/20",
    amber: "bg-[#ffb86c]/10 text-[#ffb86c] border-[#ffb86c]/20",
    blue: "bg-[#58a6ff]/10 text-[#58a6ff] border-[#58a6ff]/20",
    neutral: "bg-white/5 text-[#8b949e] border-white/10",
  };

  const sizes = {
    sm: "px-2 py-0.5 text-xs",
    md: "px-3 py-1 text-sm",
  };

  const baseStyles = `
    inline-flex items-center rounded-full border
    font-mono font-medium
    ${colors[color]}
    ${sizes[size]}
  `;

  const interactiveStyles =
    interactive ? "cursor-pointer hover:scale-105 transition-transform" : "";

  return (
    <motion.span
      className={`${baseStyles} ${interactiveStyles}`}
      whileHover={interactive ? { scale: 1.05 } : undefined}
      whileTap={interactive ? { scale: 0.95 } : undefined}
    >
      {text}
    </motion.span>
  );
}
