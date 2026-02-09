"use client";

import { motion } from "framer-motion";
import { MotionTokens } from "@/lib/MotionTokens";

interface TextMaskProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export default function TextMask({
  children,
  className = "",
  delay = 0,
}: TextMaskProps) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: "100%" }}
        whileInView={{ y: 0 }}
        viewport={{ once: true }}
        transition={{
          ...MotionTokens.transition.premium,
          delay: delay,
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}
