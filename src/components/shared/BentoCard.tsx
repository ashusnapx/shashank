"use client";

import { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import { DesignTokens } from "@/lib/DesignTokens";
import { MotionTokens } from "@/lib/MotionTokens";

interface BentoCardProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: string;
  onClick?: () => void;
  variant?: "standard" | "industrial";
  idCode?: string;
}

export default function BentoCard({
  children,
  className = "",
  glowColor = "rgba(0, 255, 159, 0.15)",
  onClick,
  variant = "standard",
  idCode,
}: BentoCardProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isMobile) return;
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setMousePosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const isIndustrial = variant === "industrial";

  return (
    <motion.div
      ref={containerRef}
      className={`relative group bg-[#0d1117] border border-white/[0.08] overflow-hidden ${isIndustrial ? "border-notched" : ""} ${className}`}
      style={isIndustrial ? {} : { borderRadius: DesignTokens.radius["2xl"] }}
      onMouseMove={handleMouseMove}
      onClick={onClick}
      whileHover={
        isMobile ?
          {}
        : { scale: 1.01, transition: MotionTokens.transition.premium }
      }
    >
      {/* Background Technical Grid (Industrial only) */}
      {isIndustrial && (
        <div className='absolute inset-0 tech-grid opacity-10 pointer-events-none' />
      )}

      {/* Spotlight Glow Effect (Desktop Only) */}
      {!isMobile && (
        <div
          className='pointer-events-none absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity duration-300'
          style={{
            background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, ${glowColor}, transparent 40%)`,
          }}
        />
      )}

      {/* Tech ID Code Label */}
      {idCode && (
        <div className='absolute top-4 left-4 z-20 opacity-40 group-hover:opacity-100 transition-opacity'>
          <span className='label-tech text-[8px] bg-white/5 px-2 py-0.5 border border-white/10 rounded-sm'>
            {idCode}
          </span>
        </div>
      )}

      {/* Corner "Hardware" Marks */}
      {isIndustrial && (
        <>
          <div className='absolute top-0 right-0 w-8 h-8 pointer-events-none border-t border-r border-[#00ff9f]/20' />
          <div className='absolute bottom-0 left-0 w-8 h-8 pointer-events-none border-l border-b border-[#00ff9f]/20' />
          <div className='absolute top-4 right-4 flex gap-1'>
            <div className='w-1 h-1 rounded-full bg-[#00ff9f]/20' />
            <div className='w-1 h-1 rounded-full bg-[#00ff9f]/20' />
          </div>
        </>
      )}

      {/* Content */}
      <div className='relative z-10 w-full h-full'>{children}</div>

      {/* Inner Highlight Border */}
      {!isIndustrial && (
        <div
          className='absolute inset-px pointer-events-none group-hover:border-white/10 transition-colors duration-500'
          style={{ borderRadius: `calc(${DesignTokens.radius["2xl"]} - 1px)` }}
        />
      )}

      {/* Scanline Pulse for Industrial */}
      {isIndustrial && (
        <div className='scanline-pulse hidden group-hover:block' />
      )}
    </motion.div>
  );
}
