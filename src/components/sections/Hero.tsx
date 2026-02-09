"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { Terminal, Send, Briefcase, Zap } from "lucide-react";
import BentoCard from "@/components/shared/BentoCard";
import MagneticButton from "@/components/shared/MagneticButton";
import TextMask from "@/components/effects/TextMask";
import LiveTerminal from "@/components/effects/LiveTerminal";
import { heroContent, contactContent } from "@/data/content";
import Image from "next/image";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollY } = useScroll();

  // Scroll Zoom & Parallax Transforms
  const portraitScale = useTransform(scrollY, [0, 800], [1, 2.2]);
  const portraitY = useTransform(scrollY, [0, 800], [0, 200]);
  const contentY = useTransform(scrollY, [0, 400], [0, -50]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);

  const smoothPortraitScale = useSpring(portraitScale, {
    stiffness: 100,
    damping: 30,
  });
  const smoothPortraitY = useSpring(portraitY, { stiffness: 100, damping: 30 });

  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={containerRef}
      className='relative min-h-[120vh] flex items-center justify-center overflow-hidden py-32 tech-grid'
    >
      {/* Background Coordinate System */}
      <div className='absolute inset-0 tech-grid-dots pointer-events-none' />

      {/* HUD Borders (Fixed Position) */}
      <div className='absolute inset-10 border border-white/[0.03] pointer-events-none border-notched'>
        <div className='absolute top-0 left-1/2 -translate-x-1/2 px-4 py-1 bg-[#0a0e14] border-x border-b border-white/10 label-tech text-[8px]'>
          System Status: Operational // v4.0.1
        </div>
        <div className='absolute bottom-4 left-4 label-tech text-[8px] opacity-30'>
          LAT: 12.9716° N / LONG: 77.5946° E
        </div>
      </div>

      <div className='relative z-10 container max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center'>
        {/* Left Side: Technical Data & Hero Text */}
        <motion.div
          className='lg:col-span-7 text-left space-y-6 md:space-y-8 mt-12 lg:mt-0'
          style={{ y: contentY, opacity }}
        >
          {/* Micro-label Header */}
          <div className='flex items-center gap-4'>
            <div className='w-8 h-[1px] bg-[#00ff9f]' />
            <span className='label-tech text-[#00ff9f] text-[10px] md:text-xs'>
              Identity Verified / SDET Core
            </span>
          </div>

          <div className='space-y-4'>
            <TextMask delay={0.2}>
              <h1 className='text-5xl sm:text-7xl md:text-[110px] font-black text-white tracking-tighter leading-[0.8] uppercase'>
                SHASHANK
                <br />
                <span className='opacity-20'>N.U.</span>
              </h1>
            </TextMask>

            <TextMask delay={0.4}>
              <div className='flex items-start gap-4 max-w-xl'>
                <Terminal className='w-5 h-5 md:w-6 md:h-6 text-[#58a6ff] mt-1 shrink-0' />
                <p className='text-[#8b949e] text-base md:text-xl font-light leading-relaxed border-l border-white/10 pl-4'>
                  {heroContent.tagline}
                </p>
              </div>
            </TextMask>

            {/* Dynamic Command Terminal */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className='max-w-md pt-4'
            >
              <LiveTerminal />
            </motion.div>
          </div>

          {/* Technical Metadata Row */}
          <div className='grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8 py-6 md:py-8 border-y border-white/[0.05]'>
            <div>
              <p className='label-tech text-[7px] md:text-[8px] mb-1'>
                Architecture
              </p>
              <p className='text-white font-bold text-xs md:text-sm'>
                Scalable QA
              </p>
            </div>
            <div>
              <p className='label-tech text-[7px] md:text-[8px] mb-1'>
                Primary Logic
              </p>
              <p className='text-white font-bold text-xs md:text-sm'>
                Playwright/TS
              </p>
            </div>
            <div className='col-span-2 md:col-span-1'>
              <p className='label-tech text-[7px] md:text-[8px] mb-1'>
                Deployment
              </p>
              <p className='text-white font-bold text-xs md:text-sm'>
                TCS Enterprise
              </p>
            </div>
          </div>

          <div className='flex flex-wrap items-center gap-4 md:gap-6 pt-4'>
            <MagneticButton
              onClick={scrollToProjects}
              variant='primary'
              className='scale-100 md:scale-110'
            >
              <Zap className='w-4 h-4 md:w-5 md:h-5' />
              {heroContent.cta.primary}
            </MagneticButton>

            <div className='flex gap-2'>
              <div
                className='w-10 h-10 border border-white/10 flex items-center justify-center rounded-sm hover:bg-[#00ff9f]/10 transition-colors cursor-pointer'
                onClick={() =>
                  window.open(contactContent.social.github, "_blank")
                }
              >
                <Briefcase className='w-4 h-4 text-white' />
              </div>
              <div
                className='w-10 h-10 border border-white/10 flex items-center justify-center rounded-sm hover:bg-[#58a6ff]/10 transition-colors cursor-pointer'
                onClick={() =>
                  window.open(contactContent.social.linkedin, "_blank")
                }
              >
                <Send className='w-4 h-4 text-white' />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Side: Cinematic Portrait Command Center */}
        <div className='lg:col-span-5 relative mt-12 lg:mt-0'>
          <motion.div
            className='relative w-full aspect-square max-w-[320px] md:max-w-[500px] mx-auto'
            style={{
              scale: smoothPortraitScale,
              y: smoothPortraitY,
            }}
          >
            {/* HUD Rings Decoration */}
            <div className='absolute inset-0 border border-dashed border-[#00ff9f]/20 rounded-full animate-[spin_20s_linear_infinite] scale-110 pointer-events-none' />
            <div className='absolute inset-0 border border-white/5 rounded-full scale-125 pointer-events-none' />

            <BentoCard
              variant='industrial'
              className='w-full h-full relative z-10'
              glowColor='rgba(0, 255, 159, 0.3)'
            >
              <Image
                src='/images/intimidating_portrait.png'
                alt='Shashank N U - Professional Portrait'
                fill
                className='object-cover grayscale-0'
                priority
              />
              <div className='absolute inset-0 bg-gradient-to-t from-[#0a0e14] via-transparent to-transparent opacity-60' />
            </BentoCard>

            {/* Diagnostic Tags Overlapping Portrait */}
            <motion.div
              className='absolute -top-4 -right-4 md:-right-12 z-20 xl:block'
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 1 }}
            >
              <div className='bg-[#151b23]/90 backdrop-blur-md p-2 md:p-3 border border-white/10 border-notched shadow-2xl'>
                <p className='label-tech text-[6px] md:text-[7px] text-[#00ff9f] mb-1'>
                  Visual Diagnostic
                </p>
                <div className='flex gap-1'>
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div key={i} className='w-1 h-2 md:h-3 bg-[#00ff9f]/40' />
                  ))}
                  <div className='w-3 md:w-4 h-2 md:h-3 bg-[#00ff9f]' />
                </div>
              </div>
            </motion.div>

            <motion.div
              className='absolute bottom-6 md:bottom-12 -left-8 md:-left-16 z-20 xl:block'
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 1.2 }}
            >
              <div className='bg-[#151b23]/90 backdrop-blur-md p-2 md:p-3 border border-white/10 border-notched shadow-2xl'>
                <p className='label-tech text-[6px] md:text-[7px] text-[#58a6ff] mb-1'>
                  Logic Core Status
                </p>
                <p className='text-[8px] md:text-[10px] text-white font-mono'>
                  STABLE // 99.8%
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Floating Coordinate Particles */}
      <div
        className='absolute top-[10%] left-[5%] label-tech text-[6px] opacity-20 vertical-text'
        style={{ writingMode: "vertical-rl" }}
      >
        X: 43.1292 / Y: 11.0023 / Z: 0.00
      </div>
      <div
        className='absolute bottom-[20%] right-[3%] label-tech text-[6px] opacity-20 vertical-text'
        style={{ writingMode: "vertical-rl" }}
      >
        CORE_LOAD_IDX: 0.114 / SEQ_A_0012
      </div>
    </section>
  );
}
