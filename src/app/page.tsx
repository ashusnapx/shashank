"use client";

import dynamic from "next/dynamic";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Experience from "@/components/sections/Experience";
import Projects from "@/components/sections/Projects";
import Skills from "@/components/sections/Skills";
import BeyondWork from "@/components/sections/BeyondWork";
import Education from "@/components/sections/Education";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/shared/Footer";

// Dynamically import ParticleBackground to avoid SSR issues
const ParticleBackground = dynamic(
  () => import("@/components/effects/ParticleBackground"),
  { ssr: false },
);

export default function Home() {
  return (
    <>
      {/* Fixed particle background layer */}
      <div className='fixed inset-0 z-0 pointer-events-none'>
        <ParticleBackground />
      </div>

      {/* Main content */}
      <div className='relative z-10'>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Contact />
        <Footer />
      </div>
    </>
  );
}
