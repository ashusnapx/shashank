"use client";

import { useState } from "react";
import { motion, useMotionValue } from "framer-motion";
import { ExternalLink, Terminal, Eye } from "lucide-react";
import BentoCard from "@/components/shared/BentoCard";
import ProjectModal from "@/components/shared/ProjectModal";
import { projects, Project } from "@/data/projects";
import Image from "next/image";

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = (project: Project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  return (
    <section id='projects' className='py-24 relative overflow-x-hidden'>
      <div className='container max-w-6xl mx-auto px-4 md:px-6 relative z-10'>
        {/* Section Header */}
        <div className='mb-12 md:mb-16'>
          <div className='flex items-center gap-3 mb-4'>
            <div className='w-12 h-[2px] bg-[#00ff9f]' />
            <span className='text-[#00ff9f] font-mono tracking-widest uppercase text-[10px] md:text-sm'>
              Case Studies
            </span>
          </div>
          <h2 className='text-3xl md:text-6xl font-black text-white tracking-tighter uppercase'>
            SELECTED PROJECTS
          </h2>
        </div>

        {/* Bento Grid */}
        <div className='grid grid-cols-1 md:grid-cols-12 gap-6'>
          {projects.map((project, index) => (
            <BentoProjectCard
              key={project.id}
              project={project}
              index={index}
              onClick={() => openModal(project)}
            />
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </section>
  );
}

function BentoProjectCard({
  project,
  index,
  onClick,
}: {
  project: Project;
  index: number;
  onClick: () => void;
}) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const isLarge = index === 0;

  return (
    <BentoCard
      variant='industrial'
      idCode={`PRJ-00${index + 1}`}
      className={`${isLarge ? "md:col-span-8" : "md:col-span-4"} h-[450px] md:h-[500px] cursor-pointer relative group z-10`}
      onClick={onClick}
    >
      <div className='w-full h-full relative' onMouseMove={handleMouseMove}>
        {/* Background Image */}
        <div className='absolute inset-0 bg-[#0a0e14]'>
          <Image
            src='/images/IMG-20260102-WA0031.jpg'
            alt={project.title}
            fill
            className='object-cover opacity-10 grayscale transition-all duration-700 group-hover:opacity-20 group-hover:scale-105'
          />
        </div>

        {/* Technical Coordinate Overlay */}
        <div className='absolute top-12 left-6 label-tech text-[6px] opacity-20 pointer-events-none uppercase'>
          SEC_AUTH: 0x{index}A2F // BYPASS: OFF
        </div>

        {/* Hover Mask Reveal */}
        <motion.div
          className='absolute inset-0 pointer-events-none hidden md:block'
          style={
            {
              background: "transparent",
              WebkitMaskImage:
                "radial-gradient(200px circle at var(--x, 0px) var(--y, 0px), black 100%, transparent 0%)",
              maskImage:
                "radial-gradient(200px circle at var(--x, 0px) var(--y, 0px), black 100%, transparent 0%)",
              "--x": mouseX,
              "--y": mouseY,
            } as React.CSSProperties
          }
        >
          <Image
            src='/images/IMG-20260102-WA0031.jpg'
            alt={`${project.title} - ${project.tagline}`}
            fill
            className='object-cover grayscale-0 opacity-40'
          />
        </motion.div>

        {/* Technical Impact Graph (Industrial Micro-UI) */}
        <div className='absolute top-6 right-16 md:right-20 z-20 hidden group-hover:flex items-end gap-0.5 h-6'>
          {[0.4, 0.7, 0.5, 0.9, 0.6, 0.8].map((val, i) => (
            <motion.div
              key={i}
              initial={{ height: 0 }}
              animate={{ height: `${val * 100}%` }}
              className='w-1 bg-[#00ff9f]/40'
            />
          ))}
        </div>

        {/* Floating Details Overlay */}
        <div className='absolute inset-0 p-6 md:p-8 flex flex-col justify-end bg-gradient-to-t from-[#0a0e14] via-transparent to-transparent'>
          <div className='space-y-3 md:space-y-4'>
            <div className='flex items-center gap-2'>
              <Terminal className='w-3 h-3 md:w-4 md:h-4 text-[#00ff9f]' />
              <div className='flex flex-wrap gap-2'>
                {project.technologies.slice(0, 2).map((tech) => (
                  <span
                    key={tech}
                    className='label-tech text-[7px] md:text-[8px] border border-white/10 px-2 py-0.5 rounded-sm bg-white/5 uppercase'
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <h3
              className={`font-black text-white leading-tight uppercase tracking-tighter ${isLarge ? "text-3xl md:text-5xl" : "text-2xl md:text-3xl"}`}
            >
              {project.title}
            </h3>

            <p className='text-[#8b949e] line-clamp-2 text-xs md:text-sm leading-relaxed max-w-sm uppercase'>
              {project.description}
            </p>

            <div className='flex items-center justify-between pt-4 opacity-100 md:opacity-0 group-hover:opacity-100 transform translate-y-0 md:translate-y-4 group-hover:translate-y-0 transition-all duration-500'>
              <span className='text-[#00ff9f] text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] flex items-center gap-2'>
                ANALYSIS COMPLETE{" "}
                <ExternalLink className='w-3 h-3 md:w-4 md:h-4' />
              </span>
              <span className='label-tech text-[6px] md:text-[8px] uppercase'>
                01/01/2026
              </span>
            </div>
          </div>
        </div>

        {/* Corner Eye Icon */}
        <div className='absolute top-6 right-6 p-2 rounded-sm bg-[#00ff9f]/10 border border-[#00ff9f]/20 opacity-0 group-hover:opacity-100 transition-opacity'>
          <Eye className='w-4 h-4 text-[#00ff9f]' />
        </div>
      </div>
    </BentoCard>
  );
}
