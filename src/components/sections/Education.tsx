"use client";

import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { educationContent } from "@/data/content";

export default function Education() {
  return (
    <section id='education' className='py-24 relative tech-grid'>
      <div className='container max-w-6xl mx-auto px-4 md:px-6'>
        {/* Section Header */}
        <div className='mb-12 md:mb-16'>
          <div className='flex items-center gap-3 mb-4'>
            <div className='w-12 h-px bg-[#58a6ff]' />
            <span className='label-tech text-[#58a6ff] text-[10px] md:text-xs'>
              Academic // Registry
            </span>
          </div>
          <h2 className='text-3xl md:text-6xl font-black text-white tracking-tighter uppercase'>
            LOGIC TRAINING
          </h2>
        </div>

        <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
          {educationContent.map((edu, index) => (
            <motion.div
              key={edu.id}
              className='relative bg-[#0d1117] border border-white/10 p-6 md:p-8 border-notched group overflow-hidden'
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              {/* Corner Pulse (Industrial Micro-UI) */}
              <div className='absolute top-0 right-0 p-4 opacity-20'>
                <div className='w-1.5 h-1.5 bg-[#58a6ff] rounded-full animate-pulse' />
              </div>

              <div className='relative z-10'>
                {/* Meta Data Header */}
                <div className='flex items-center justify-between mb-6 border-b border-white/5 pb-4'>
                  <div className='flex flex-col'>
                    <span className='label-tech text-[6px] text-white opacity-40 uppercase'>
                      INST_REF: 0xEDU_{index}
                    </span>
                    <span className='label-tech text-[9px] md:text-[10px] text-[#58a6ff] uppercase tracking-tighter'>
                      {edu.duration}
                    </span>
                  </div>
                  <GraduationCap className='w-4 h-4 md:w-5 md:h-5 text-[#58a6ff]/40' />
                </div>

                {/* Degree & Inst */}
                <div className='mb-6'>
                  <h3 className='text-xl md:text-2xl font-black text-white tracking-tighter uppercase leading-tight mb-2 group-hover:text-[#58a6ff] transition-colors'>
                    {edu.degree}
                  </h3>
                  <p className='label-tech text-[9px] md:text-[10px] text-[#8b949e] italic uppercase'>
                    {edu.institution}
                  </p>
                </div>

                {/* Score Diagnostic */}
                <div className='flex items-center gap-3 mb-8 p-4 bg-white/5 border-l-2 border-[#00ff9f]/40'>
                  <div className='flex flex-col'>
                    <span className='label-tech text-[6px] text-[#8b949e] uppercase'>
                      ACADEMIC_PERFORMANCE_IDX
                    </span>
                    <span className='text-xl md:text-2xl font-black text-white tracking-tighter'>
                      {edu.cgpa}{" "}
                      <span className='text-[10px] md:text-xs text-[#8b949e]'>
                        / 10.0
                      </span>
                    </span>
                  </div>
                </div>

                {/* Logic Pillars */}
                <div className='space-y-3'>
                  <p className='label-tech text-[7px] text-white opacity-40 uppercase'>
                    Core_Pillars // Training_Focus
                  </p>
                  <div className='flex flex-wrap gap-2'>
                    {edu.highlights.map((highlight) => (
                      <span
                        key={highlight}
                        className='px-2 py-1 md:px-3 md:py-1 text-[8px] md:text-[9px] font-mono border border-white/10 text-[#8b949e] hover:border-[#58a6ff]/40 hover:text-white transition-colors uppercase tracking-widest'
                        style={{
                          clipPath:
                            "polygon(4px 0, 100% 0, 100% 100%, 0 100%, 0 4px)",
                        }}
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Industrial Accent Bottom */}
              <div className='absolute bottom-0 right-0 w-12 h-1 bg-[#58a6ff]/20' />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
