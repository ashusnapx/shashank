"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "ghost";
}

export default function MagneticButton({
  children,
  className = "",
  onClick,
  variant = "primary",
}: MagneticButtonProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!buttonRef.current) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } =
      buttonRef.current.getBoundingClientRect();
    const x = clientX - (left + width / 2);
    const y = clientY - (top + height / 2);
    setPosition({ x: x * 0.35, y: y * 0.35 });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  const variantStyles = {
    primary:
      "bg-[#00ff9f] text-[#0a0e14] hover:shadow-[0_0_20px_rgba(0,255,159,0.4)]",
    secondary: "bg-white/5 border border-white/10 text-white hover:bg-white/10",
    ghost: "text-[#8b949e] hover:text-[#00ff9f]",
  };

  return (
    <motion.button
      ref={buttonRef}
      className={`relative px-8 py-3 rounded-full font-bold transition-all duration-300 ${variantStyles[variant]} ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", damping: 15, stiffness: 150, mass: 0.1 }}
      onClick={onClick}
    >
      <span className='relative z-10 flex items-center gap-2'>{children}</span>

      {/* Glow highlight on hover */}
      <div className='absolute inset-0 rounded-full bg-white/20 opacity-0 hover:opacity-100 transition-opacity pointer-events-none blur-md' />
    </motion.button>
  );
}
