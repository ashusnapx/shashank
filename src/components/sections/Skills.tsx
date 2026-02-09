"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Code2, Wrench, Globe } from "lucide-react";
import { skillCategories } from "@/data/skills";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  CheckCircle2,
  Code2,
  Wrench,
  Globe,
};

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<string>("testing");

  return (
    <section id='skills' className='py-24 relative tech-grid overflow-x-hidden'>
      <div className='container max-w-6xl mx-auto px-4 md:px-6'>
        {/* Section Header */}
        <div className='mb-12 md:mb-16'>
          <div className='flex items-center gap-3 mb-4'>
            <div className='w-12 h-px bg-[#00ff9f]' />
            <span className='label-tech text-[#00ff9f] text-[10px] md:text-xs'>
              Registry // Logic_Stack
            </span>
          </div>
          <h2 className='text-3xl md:text-6xl font-black text-white tracking-tighter uppercase'>
            TECHNICAL CAPABILITIES
          </h2>
        </div>

        {/* Category Tabs / Industrial Navigation */}
        <div className='flex items-center gap-3 mb-12 overflow-x-auto pb-4 no-scrollbar -mx-4 px-4 md:mx-0 md:px-0 md:flex-wrap relative z-20'>
          {skillCategories.map((category) => {
            const Icon = iconMap[category.icon];
            const isActive = activeCategory === category.id;

            return (
              <motion.button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`
                  relative flex items-center gap-3 px-6 py-3 border-notched border text-[9px] md:text-[10px] font-mono uppercase tracking-[0.2em]
                  transition-all duration-300 shrink-0
                  ${
                    isActive ?
                      "bg-[#00ff9f]/10 border-[#00ff9f]/40 text-[#00ff9f]"
                    : "bg-[#0d1117] border-white/10 text-[#8b949e] hover:border-white/20 hover:text-white"
                  }
                `}
                whileTap={{ scale: 0.98 }}
              >
                {Icon && <Icon className='w-4 h-4' />}
                {category.title}
                {isActive && (
                  <div className='absolute top-0 right-0 w-1.5 h-1.5 bg-[#00ff9f]' />
                )}
              </motion.button>
            );
          })}
        </div>

        {/* Skills Grid - High Density Industrial Cards */}
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6'>
          {skillCategories
            .find((c) => c.id === activeCategory)
            ?.skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                className='relative bg-[#0d1117] border border-white/5 p-5 md:p-6 border-notched group hover:border-[#00ff9f]/30 transition-colors'
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <div className='absolute top-0 right-0 p-2 opacity-10 group-hover:opacity-40 transition-opacity'>
                  <span className='label-tech text-[6px]'>0x{index}F</span>
                </div>

                <div className='flex items-center justify-between mb-4'>
                  <span className='label-tech text-[9px] md:text-[10px] text-white tracking-widest uppercase'>
                    {skill.name}
                  </span>
                  <span className='text-[9px] md:text-[10px] font-mono text-[#00ff9f] opacity-60'>
                    {skill.level}%
                  </span>
                </div>

                {/* Technical Progress Bar */}
                <div className='h-1 bg-white/5 overflow-hidden flex gap-0.5'>
                  <motion.div
                    className='h-full bg-[#00ff9f]'
                    initial={{ width: 0 }}
                    animate={{ width: `${skill.level}%` }}
                    transition={{ duration: 1.5, ease: "circOut" }}
                  />
                  <div className='flex-1 bg-white/5' />
                </div>

                <div className='mt-4 flex justify-between items-center'>
                  <div className='flex gap-1'>
                    {[1, 2, 3].map((i) => (
                      <div
                        key={i}
                        className={`w-3 h-0.5 ${i / 3 <= skill.level / 100 ? "bg-[#00ff9f]/40" : "bg-white/5"}`}
                      />
                    ))}
                  </div>
                  <span className='label-tech text-[6px] opacity-20 italic uppercase'>
                    OPTIMIZED
                  </span>
                </div>
              </motion.div>
            ))}
        </div>

        {/* Logic Stack Summary - Industrial Banner */}
        <motion.div
          className='mt-12 md:mt-16 relative overflow-hidden bg-[#0d1117] border border-white/10 p-6 md:p-8 border-notched'
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <div className='absolute top-0 left-0 w-32 h-32 bg-[#00ff9f]/5 blur-[80px] -translate-x-1/2 -translate-y-1/2' />

          <div className='grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 text-left relative z-10'>
            {[
              { label: "Testing Tools", value: "10+", code: "T_TOOL_SEC" },
              { label: "Logic Engines", value: "6", code: "L_ENG_09" },
              { label: "Uptime (Years)", value: "3+", code: "UP_VAL_V4" },
              { label: "Architecture Refs", value: "8+", code: "ARC_STACK" },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className='border-l border-white/10 pl-4'
              >
                <div className='label-tech text-[6px] text-[#8b949e] mb-1'>
                  {stat.code}
                </div>
                <div className='text-2xl md:text-3xl font-black text-white tracking-tighter mb-1 uppercase'>
                  {stat.value}
                </div>
                <div className='label-tech text-[7px] md:text-[8px] text-[#00ff9f] opacity-60 uppercase'>
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
