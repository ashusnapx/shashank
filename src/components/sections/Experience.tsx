"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { experiences } from "@/data/experience";

export default function Experience() {
  const [expandedId, setExpandedId] = useState<string | null>("tcs");

  return (
    <section id='experience' className='py-24 relative tech-grid'>
      <div className='container max-w-6xl mx-auto px-4 md:px-6'>
        {/* Section Header */}
        <div className='mb-12 md:mb-16'>
          <div className='flex items-center gap-3 mb-4'>
            <div className='w-12 h-px bg-[#00ff9f]' />
            <span className='label-tech text-[#00ff9f] text-[10px] md:text-xs'>
              Trace // Experience_Log
            </span>
          </div>
          <h2 className='text-3xl md:text-6xl font-black text-white tracking-tighter uppercase'>
            PROFESSIONAL SEQUENCE
          </h2>
        </div>

        <div className='relative'>
          {/* Sequencing Timeline Line */}
          <div className='absolute left-4 md:left-8 top-0 bottom-0 w-px bg-white/10' />

          {/* Experience Cards */}
          <div className='space-y-6'>
            {experiences.map((exp, index) => {
              const isExpanded = expandedId === exp.id;

              return (
                <motion.div
                  key={exp.id}
                  className='relative pl-10 md:pl-20'
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                >
                  {/* Sequence Node */}
                  <div
                    className={`absolute left-2 md:left-6 top-6 w-4 h-4 border border-white/20 bg-[#0a0e14] rotate-45 flex items-center justify-center transition-colors ${isExpanded ? "border-[#00ff9f]" : ""}`}
                  >
                    <div
                      className={`w-1.5 h-1.5 bg-[#00ff9f] ${isExpanded ? "opacity-100" : "opacity-20"}`}
                    />
                  </div>

                  {/* Industrial Card */}
                  <div
                    className={`
                      relative bg-[#0d1117]/80 backdrop-blur-md border border-notched transition-all duration-500 cursor-pointer overflow-hidden
                      ${isExpanded ? "border-[#00ff9f]/40 shadow-[0_0_30px_rgba(0,255,159,0.05)]" : "border-white/10 hover:border-white/20"}
                    `}
                    onClick={() => setExpandedId(isExpanded ? null : exp.id)}
                  >
                    {/* Industrial Corner Marks */}
                    <div className='absolute top-0 right-0 w-4 h-4 border-t border-r border-[#00ff9f]/20 pointer-events-none' />
                    <div className='absolute bottom-0 left-0 w-4 h-4 border-b border-l border-[#00ff9f]/20 pointer-events-none' />

                    <div className='p-5 md:p-8'>
                      <div className='flex flex-col md:flex-row md:items-start justify-between gap-4'>
                        <div className='flex-1'>
                          {/* Metadata Row */}
                          <div className='flex items-center gap-4 mb-4'>
                            <span className='label-tech text-[7px] md:text-[8px] opacity-40 uppercase'>
                              ENTRY_ID: 0x0{experiences.length - index}
                            </span>
                            <div className='h-px w-6 md:w-8 bg-white/10' />
                            <span className='label-tech text-[7px] md:text-[8px] text-[#8b949e] uppercase'>
                              {exp.duration}
                            </span>
                          </div>

                          {/* Role & Company */}
                          <div className='space-y-2 mb-4'>
                            <h3 className='text-lg md:text-2xl font-black text-white tracking-tight uppercase leading-[1.1] md:leading-tight'>
                              {exp.role}
                            </h3>
                            <div className='flex flex-wrap items-center gap-2'>
                              <span className='text-[#00ff9f] font-bold text-xs md:text-sm uppercase tracking-tighter'>
                                {exp.company}
                              </span>
                              <div className='w-1 h-1 rounded-full bg-white/20' />
                              <span className='text-[#8b949e] text-[10px] md:text-xs uppercase mono tracking-tighter'>
                                {exp.location}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Status Ticker (Industrial Only) */}
                        {exp.endDate === "Present" && (
                          <div className='flex items-center gap-2 bg-[#00ff9f]/10 border border-[#00ff9f]/20 px-3 py-1 border-notched w-fit self-start md:self-auto'>
                            <div className='w-1.5 h-1.5 bg-[#00ff9f] rounded-full animate-pulse' />
                            <span className='label-tech text-[7px] md:text-[8px] text-[#00ff9f] uppercase'>
                              ACTIVE_THREAD
                            </span>
                          </div>
                        )}
                      </div>

                      {/* Expanded Responsibilities */}
                      <AnimatePresence>
                        {isExpanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className='mt-6 border-t border-white/5 pt-6'
                          >
                            <div className='grid grid-cols-1 lg:grid-cols-12 gap-8'>
                              <div className='lg:col-span-8'>
                                <ul className='space-y-4 mb-8'>
                                  {exp.responsibilities.map((resp, i) => (
                                    <motion.li
                                      key={i}
                                      className='flex items-start gap-3 md:gap-4 text-[#8b949e] text-xs md:text-base leading-relaxed'
                                      initial={{ opacity: 0, x: -10 }}
                                      animate={{ opacity: 1, x: 0 }}
                                      transition={{ delay: i * 0.05 }}
                                    >
                                      <span className='label-tech text-[9px] md:text-[10px] text-[#00ff9f] mt-1 shrink-0'>
                                        0{i + 1}
                                      </span>
                                      <span>{resp}</span>
                                    </motion.li>
                                  ))}
                                </ul>
                              </div>

                              {/* Decorative Context Image (Industrial Portrait) */}
                              <div className='hidden lg:block lg:col-span-4 relative h-48 border border-white/10 border-notched overflow-hidden grayscale'>
                                <Image
                                  src='/images/ai_gen/experience_industrial.png'
                                  alt='Industrial software development workplace setup'
                                  fill
                                  className='object-cover opacity-60'
                                />
                                <div className='absolute inset-0 bg-gradient-to-t from-[#0d1117] to-transparent' />
                                <div className='absolute bottom-2 left-2 label-tech text-[6px] opacity-40 uppercase'>
                                  Contextual_Execution_Preview
                                </div>
                              </div>
                            </div>

                            {/* Logic Stack Tag Cloud */}
                            <div className='bg-white/5 p-4 border border-white/5'>
                              <p className='label-tech text-[7px] md:text-[8px] text-white opacity-40 mb-3 uppercase'>
                                Logic_Stack // Dependencies
                              </p>
                              <div className='flex flex-wrap gap-2'>
                                {exp.technologies.map((tech) => (
                                  <div
                                    key={tech}
                                    className='px-3 py-1 border border-white/10 text-[8px] md:text-[10px] font-mono text-white/60 hover:border-[#00ff9f]/40 hover:text-white transition-colors uppercase tracking-widest'
                                  >
                                    {tech}
                                  </div>
                                ))}
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* Industrial Interaction Overlay */}
                    <div
                      className={`absolute bottom-0 right-0 px-3 md:px-4 py-0.5 md:py-1 label-tech text-[5px] md:text-[6px] opacity-20 bg-white/5 pointer-events-none uppercase`}
                    >
                      {isExpanded ? "COLLAPSE_STREAM" : "READ_DETAILS"}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
