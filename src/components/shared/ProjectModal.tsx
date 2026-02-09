"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Github, ExternalLink, Terminal, CheckCircle2 } from "lucide-react";
import Image from "next/image";
import { Project } from "@/data/projects";
import { MotionTokens } from "@/lib/MotionTokens";
import MagneticButton from "./MagneticButton";

interface ProjectModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function ProjectModal({
  project,
  isOpen,
  onClose,
}: ProjectModalProps) {
  if (!project) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className='fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8'>
          {/* Backdrop */}
          <motion.div
            className='absolute inset-0 bg-[#0a0e14]/90 backdrop-blur-xl'
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Modal Content */}
          <motion.div
            className='relative w-full max-w-5xl max-h-[90vh] bg-[#151b23] border border-white/10 rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row'
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={MotionTokens.transition.premium}
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className='absolute top-6 right-6 z-20 p-2 rounded-full bg-black/50 text-white/50 hover:text-white transition-colors border border-white/10'
            >
              <X className='w-6 h-6' />
            </button>

            {/* Media side */}
            <div className='relative w-full md:w-1/2 h-64 md:h-auto overflow-hidden bg-black'>
              <Image
                src='/images/IMG-20260102-WA0031.jpg' // Using available user image
                alt={`${project.title} - ${project.tagline}`}
                fill
                className='object-cover opacity-60'
              />
              <div className='absolute inset-0 bg-gradient-to-r from-transparent to-[#151b23] hidden md:block' />
              <div className='absolute inset-0 bg-gradient-to-t from-[#151b23] to-transparent md:hidden' />

              <div className='absolute bottom-8 left-8'>
                <div className='flex items-center gap-3 mb-2'>
                  <div className='p-2 rounded-lg bg-[#00ff9f]/10 border border-[#00ff9f]/20'>
                    <Terminal className='w-6 h-6 text-[#00ff9f]' />
                  </div>
                  <h2 className='text-3xl font-black text-white tracking-tighter uppercase'>
                    {project.title}
                  </h2>
                </div>
                <p className='text-[#00ff9f] font-mono text-sm uppercase tracking-widest'>
                  {project.tagline}
                </p>
              </div>
            </div>

            {/* Content side */}
            <div className='flex-1 p-8 md:p-12 overflow-y-auto'>
              <div className='space-y-8'>
                <div>
                  <h3 className='text-white font-bold mb-4 flex items-center gap-2'>
                    <span className='w-8 h-[2px] bg-[#00ff9f]' />
                    About Project
                  </h3>
                  <p className='text-[#8b949e] leading-relaxed text-lg'>
                    {project.description}
                  </p>
                </div>

                <div>
                  <h3 className='text-white font-bold mb-4 flex items-center gap-2'>
                    <span className='w-8 h-[2px] bg-[#58a6ff]' />
                    Key Impact
                  </h3>
                  <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
                    {project.impact.map((item, i) => (
                      <div
                        key={i}
                        className='flex items-start gap-3 p-4 rounded-xl bg-white/5 border border-white/5'
                      >
                        <CheckCircle2 className='w-5 h-5 text-[#00ff9f] mt-1 shrink-0' />
                        <span className='text-[#e6edf3] text-sm'>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className='text-white font-bold mb-4'>Stack</h3>
                  <div className='flex flex-wrap gap-2'>
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className='px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-[#8b949e]'
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className='flex flex-wrap gap-4 pt-4'>
                  {project.links.github && (
                    <MagneticButton
                      onClick={() =>
                        window.open(project.links.github, "_blank")
                      }
                      variant='primary'
                    >
                      <Github className='w-5 h-5' />
                      Source Code
                    </MagneticButton>
                  )}
                  {project.links.live && (
                    <MagneticButton
                      onClick={() => window.open(project.links.live, "_blank")}
                      variant='secondary'
                    >
                      <ExternalLink className='w-5 h-5' />
                      Live Demo
                    </MagneticButton>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
