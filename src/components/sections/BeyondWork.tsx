"use client";

import { Cpu, Plane, Bike } from "lucide-react";
import BentoCard from "@/components/shared/BentoCard";
import Image from "next/image";

const passions = [
  {
    title: "AI & Automation",
    description:
      "Exploring the frontiers of agentic AI and self-healing test systems.",
    icon: Cpu,
    image: "/images/IMG_20260116_174607665_HDR_PCT.jpg",
    className: "md:col-span-4",
    tag: "Future Tech",
  },
  {
    title: "Global Travel",
    description:
      "Documenting world-class engineering marvels and cinematic landscapes.",
    icon: Plane,
    image: "/images/IMG-20260102-WA0031.jpg",
    className: "md:col-span-8",
    tag: "London, UK",
    location: "Quest for Perspective",
  },
  {
    title: "Road Biking",
    description:
      "Finding clarity through speed and precision on the open road.",
    icon: Bike,
    image: "/images/IMG_20260116_174607665_HDR_PCT.jpg",
    className: "md:col-span-12",
    tag: "Aero Precision",
    hasBlur: true,
  },
];

export default function BeyondWork() {
  return (
    <section id='beyond' className='py-24 relative overflow-hidden tech-grid'>
      <div className='container max-w-6xl mx-auto px-4 md:px-6'>
        {/* Section Header */}
        <div className='mb-12 md:mb-16'>
          <div className='flex items-center gap-3 mb-4'>
            <div className='w-12 h-px bg-[#bc8cff]' />
            <span className='label-tech text-[#bc8cff] text-[10px] md:text-xs'>
              Environment // Outside_Lab
            </span>
          </div>
          <h2 className='text-3xl md:text-6xl font-black text-white tracking-tighter uppercase'>
            OFFLINE PARAMETERS
          </h2>
        </div>

        {/* Bento Grid */}
        <div className='grid grid-cols-1 md:grid-cols-12 gap-6'>
          {passions.map((item, index) => (
            <BentoCard
              key={index}
              variant='industrial'
              idCode={`OFF-00${index + 1}`}
              className={`md:${item.className} h-[350px] md:h-[450px] relative group overflow-hidden`}
              glowColor='rgba(188, 140, 255, 0.15)'
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                className={`object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-110 ${item.hasBlur ? "blur-[1px] group-hover:blur-0" : ""}`}
              />
              <div className='absolute inset-0 bg-gradient-to-t from-[#0a0e14] via-[#0a0e14]/40 to-transparent' />

              {/* Technical GPS Micro-label */}
              <div className='absolute top-12 left-6 z-20 pointer-events-none opacity-20 group-hover:opacity-60 transition-opacity'>
                <span className='label-tech text-[6px] uppercase'>
                  COORD_X: 43.89 / COORD_Y: 11.23
                </span>
              </div>

              <div className='absolute top-6 left-6 z-20'>
                <div className='px-3 py-1 bg-black/60 backdrop-blur-md border border-white/10 border-notched flex items-center gap-2'>
                  <span className='w-1.5 h-1.5 rounded-full bg-[#bc8cff] animate-pulse' />
                  <span className='label-tech text-[8px] text-white uppercase'>
                    {item.tag}
                  </span>
                </div>
              </div>

              <div className='absolute bottom-6 md:bottom-8 left-6 md:left-8 right-6 md:right-8 z-20'>
                <div className='flex items-center gap-3 md:gap-4 mb-3 md:mb-4'>
                  <div className='p-2 md:p-3 border border-white/10 bg-black/40 border-notched backdrop-blur-md'>
                    <item.icon className='w-5 h-5 md:w-6 md:h-6 text-[#bc8cff]' />
                  </div>
                  <h3 className='text-xl md:text-3xl font-black text-white tracking-tighter uppercase leading-none'>
                    {item.title}
                  </h3>
                </div>
                <div className='h-px w-12 bg-[#bc8cff]/40 mb-3 md:mb-4' />
                <p className='text-[#8b949e] max-w-md line-clamp-2 text-xs md:text-sm leading-relaxed'>
                  {item.description}
                </p>
                {item.location && (
                  <div className='flex items-center gap-2 mt-4 text-[#bc8cff]/80 font-mono text-[9px] md:text-[10px] uppercase tracking-widest'>
                    <div className='w-1 h-3 bg-[#bc8cff]/20' />
                    {item.location}
                  </div>
                )}
              </div>
            </BentoCard>
          ))}
        </div>
      </div>
    </section>
  );
}
