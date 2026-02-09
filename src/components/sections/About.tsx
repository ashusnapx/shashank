"use client";

import { motion } from "framer-motion";
import { Zap } from "lucide-react";
import BentoCard from "@/components/shared/BentoCard";
import { aboutContent } from "@/data/content";
import Image from "next/image";

export default function About() {
  const stats = aboutContent.stats;

  return (
    <section id='about' className='py-24 relative tech-grid'>
      <div className='absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent' />

      <div className='container max-w-6xl mx-auto px-4 md:px-6'>
        {/* Section Header */}
        <div className='mb-12 md:mb-16'>
          <div className='flex items-center gap-3 mb-4'>
            <div className='w-12 h-px bg-[#58a6ff]' />
            <span className='label-tech text-[#58a6ff] text-[10px] md:text-xs'>
              System Archive // Bio
            </span>
          </div>
          <h2 className='text-3xl md:text-6xl font-black text-white tracking-tighter uppercase'>
            THE RELIABILITY ARCHITECT
          </h2>
        </div>

        {/* Bento Grid Layout */}
        <div className='grid grid-cols-1 lg:grid-cols-12 gap-6'>
          {/* Narrative Card */}
          <BentoCard
            variant='industrial'
            idCode='BIO-ALPHA'
            className='lg:col-span-8 p-6 md:p-12'
          >
            <div className='flex flex-col h-full relative'>
              <div className='absolute top-0 right-0 label-tech text-[6px] opacity-20'>
                DATA_INT_089
              </div>

              <h3 className='text-xl md:text-4xl font-black text-white mb-6 md:mb-8 leading-tight tracking-tighter uppercase'>
                {aboutContent.headline}
              </h3>
              <div className='space-y-4 md:space-y-6 text-[#8b949e] text-base md:text-lg leading-relaxed flex-grow border-l border-[#58a6ff]/20 pl-4 md:pl-6'>
                {aboutContent.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>

              <div className='mt-8 md:mt-12 pt-6 md:pt-8 border-t border-white/5 flex flex-wrap items-center gap-4 md:gap-6'>
                <div className='flex -space-x-3'>
                  {[1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className='w-8 h-8 md:w-10 md:h-10 rounded-sm border border-white/10 bg-white/5 flex items-center justify-center transform rotate-45'
                    >
                      <Zap className='w-3 h-3 md:w-4 md:h-4 text-[#00ff9f] -rotate-45' />
                    </div>
                  ))}
                </div>
                <div>
                  <p className='label-tech text-[8px] md:text-[10px] text-white'>
                    CORE_PRINCIPLE // HIGH_AVAILABILITY
                  </p>
                  <p className='text-[8px] md:text-[9px] text-[#8b949e] mono uppercase'>
                    Protocol: Manual {"->"} Autonomous
                  </p>
                </div>
              </div>
            </div>
          </BentoCard>

          {/* Portrait/Mini-Image Card */}
          <BentoCard
            variant='industrial'
            idCode='VISUAL-ID'
            className='lg:col-span-4 relative group overflow-hidden h-[300px] md:h-[400px] lg:h-auto'
          >
            <Image
              src='/images/ai_gen/hero_cyber.png'
              alt='Shashank N U'
              fill
              className='object-cover grayscale transition-all duration-1000 group-hover:scale-110'
            />
            <div className='absolute inset-0 bg-gradient-to-t from-[#0a0e14] via-transparent to-transparent opacity-80' />
            <div className='absolute bottom-6 left-6 right-6 border-l border-[#00ff9f]/40 pl-4'>
              <p className='text-white font-black text-lg md:text-xl tracking-tighter italic uppercase leading-none'>
                &quot;Tests should be as elegant as the code they
                validate.&quot;
              </p>
              <span className='label-tech text-[7px] text-[#00ff9f] mt-2 block'>
                Instruction // Execution
              </span>
            </div>
          </BentoCard>

          {/* Stats Grid - Technical Diagnostic Readouts */}
          <div className='lg:col-span-12 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6'>
            {stats.map((stat, index) => (
              <BentoCard
                key={index}
                variant='industrial'
                idCode={`ST-0${index + 1}`}
                className='p-6 md:p-8 text-left'
                glowColor={
                  index % 2 === 0 ?
                    "rgba(0, 255, 159, 0.15)"
                  : "rgba(88, 166, 255, 0.15)"
                }
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className='flex items-end gap-1 mb-2'>
                    <p className='text-white text-3xl md:text-5xl font-black tracking-tighter leading-none'>
                      {stat.value}
                    </p>
                    <span className='text-[#00ff9f] text-lg md:text-xl font-bold'>
                      {stat.suffix}
                    </span>
                  </div>
                  <p className='label-tech text-[8px] md:text-[9px] text-[#8b949e] leading-tight border-t border-white/5 pt-3'>
                    {stat.label}
                  </p>

                  {/* Micro Diagnostic Graph */}
                  <div className='mt-4 flex gap-0.5 h-2 md:h-3 opacity-30'>
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                      <div
                        key={i}
                        className={`flex-1 bg-current ${index % 2 === 0 ? "text-[#00ff9f]" : "text-[#58a6ff]"}`}
                        style={{ height: `${Math.random() * 100}%` }}
                      />
                    ))}
                  </div>
                </motion.div>
              </BentoCard>
            ))}
          </div>

          {/* Tech Status Card */}
          <BentoCard
            variant='industrial'
            idCode='STACK-SRV'
            className='lg:col-span-12 p-6 md:p-8 bg-[#0d1117]'
          >
            <div className='flex flex-col md:flex-row items-center md:items-start lg:items-center justify-between gap-6 md:gap-8 h-full'>
              <div className='flex items-center gap-4 md:gap-6 w-full md:w-auto'>
                <div className='relative shrink-0'>
                  <div className='w-12 h-12 md:w-16 md:h-16 border border-white/10 flex items-center justify-center border-notched'>
                    <Zap className='w-6 h-6 md:w-8 md:h-8 text-[#58a6ff]' />
                  </div>
                  <div className='absolute -top-1 -right-1 w-2 h-2 bg-[#00ff9f] rounded-full animate-ping' />
                </div>
                <div>
                  <h4 className='text-white font-black text-lg md:text-xl uppercase tracking-tighter leading-none mb-1'>
                    Current Stack Focus
                  </h4>
                  <p className='label-tech text-[7px] md:text-[8px] text-[#8b949e]'>
                    Active Research // Reliability Orchestration
                  </p>
                </div>
              </div>
              <div className='flex flex-wrap justify-center md:justify-end gap-2 md:gap-3 w-full md:w-auto'>
                {["Playwright", "TypeScript", "CI/CD", "SAP", "ServiceNow"].map(
                  (tech, i) => (
                    <div
                      key={tech}
                      className='group/tag relative px-3 py-1.5 md:px-4 md:py-2 border border-white/10 text-white font-mono text-[8px] md:text-[10px] uppercase tracking-widest hover:border-[#00ff9f]/50 transition-colors'
                    >
                      <span className='opacity-40 mr-1'>0{i + 1}</span> {tech}
                      <div className='absolute top-0 right-0 w-1 h-1 bg-[#00ff9f] opacity-0 group-hover/tag:opacity-100' />
                    </div>
                  ),
                )}
              </div>
            </div>
          </BentoCard>
        </div>
      </div>
    </section>
  );
}
