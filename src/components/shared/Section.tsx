"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";

interface SectionProps {
  id: string;
  title?: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
  showGrid?: boolean;
}

export default function Section({
  id,
  title,
  subtitle,
  children,
  className = "",
  showGrid = false,
}: SectionProps) {
  return (
    <section id={id} className={`relative py-24 px-6 ${className}`}>
      {/* Optional grid background */}
      {showGrid && (
        <div className='absolute inset-0 grid-background opacity-30' />
      )}

      <div className='container max-w-6xl mx-auto relative z-10'>
        {title && (
          <motion.div
            className='mb-12'
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className='text-3xl md:text-4xl font-bold font-mono flex items-center gap-3 mb-3'>
              <span className='text-[#00ff9f]'>&gt;</span>
              {title}
            </h2>
            {subtitle && (
              <p className='text-[#8b949e] text-lg max-w-2xl'>{subtitle}</p>
            )}
          </motion.div>
        )}
        {children}
      </div>
    </section>
  );
}
