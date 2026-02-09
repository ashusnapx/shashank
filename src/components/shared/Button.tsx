"use client";

import { motion, HTMLMotionProps } from "framer-motion";
import { ReactNode } from "react";

interface ButtonProps extends Omit<HTMLMotionProps<"button">, "children"> {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  children: ReactNode;
  icon?: ReactNode;
  iconPosition?: "left" | "right";
}

export default function Button({
  variant = "primary",
  size = "md",
  children,
  icon,
  iconPosition = "right",
  className = "",
  ...props
}: ButtonProps) {
  const baseStyles = `
    relative inline-flex items-center justify-center gap-2 font-medium
    rounded-lg transition-all duration-300 ease-out
    focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[#0a0e14]
    disabled:opacity-50 disabled:cursor-not-allowed
    overflow-hidden
  `;

  const variants = {
    primary: `
      bg-[#00ff9f] text-[#0a0e14] font-semibold
      hover:shadow-[0_0_30px_rgba(0,255,159,0.4)]
      focus:ring-[#00ff9f]
    `,
    secondary: `
      bg-transparent border-2 border-[#00ff9f] text-[#00ff9f]
      hover:bg-[#00ff9f]/10 hover:shadow-[0_0_20px_rgba(0,255,159,0.2)]
      focus:ring-[#00ff9f]
    `,
    ghost: `
      bg-transparent text-[#8b949e]
      hover:text-[#e6edf3] hover:bg-white/5
      focus:ring-white/20
    `,
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  };

  return (
    <motion.button
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      {...props}
    >
      {icon && iconPosition === "left" && icon}
      <span>{children}</span>
      {icon && iconPosition === "right" && icon}

      {/* Animated border for primary */}
      {variant === "primary" && (
        <motion.div
          className='absolute inset-0 bg-gradient-to-r from-[#00ff9f] via-[#58a6ff] to-[#00ff9f] opacity-0'
          initial={false}
          whileHover={{ opacity: 0.2 }}
        />
      )}
    </motion.button>
  );
}
