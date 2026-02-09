"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { Menu, X, Terminal } from "lucide-react";
import { navLinks } from "@/data/content";
import { MotionTokens } from "@/lib/MotionTokens";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Update active section based on scroll position
      const sections = navLinks.map((link) => link.href.replace("#", ""));
      for (const section of sections.reverse()) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 150) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      const top = element.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({ top, behavior: "smooth" });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled ?
            "bg-[rgba(10,14,20,0.7)] backdrop-blur-md border-b border-white/[0.05]"
          : "bg-transparent"
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={MotionTokens.transition.smooth}
      >
        {/* Scroll Progress Bar */}
        <motion.div
          className='absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#00ff9f] to-[#58a6ff] origin-left'
          style={{ scaleX }}
        />

        <div className='container max-w-6xl mx-auto px-6 h-full'>
          <div className='flex items-center justify-between h-16 md:h-20'>
            {/* Logo */}
            <motion.a
              href='#'
              className='flex items-center gap-2 text-[#e6edf3] font-mono font-bold text-lg group'
              whileHover={{ scale: 1.02 }}
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            >
              <div className='p-1.5 rounded-lg bg-white/5 border border-white/10 group-hover:border-[#00ff9f]/50 transition-colors'>
                <Terminal className='w-5 h-5 text-[#00ff9f]' />
              </div>
              <span className='tracking-tighter'>
                shashank<span className='text-[#00ff9f]'>.nu</span>
              </span>
            </motion.a>

            {/* Desktop Navigation */}
            <div className='hidden md:flex items-center gap-1 p-1 rounded-full bg-white/5 border border-white/10 backdrop-blur-md'>
              {navLinks.map((link) => (
                <motion.button
                  key={link.href}
                  onClick={() => scrollToSection(link.href)}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all relative ${
                    activeSection === link.href.replace("#", "") ?
                      "text-[#00ff9f]"
                    : "text-[#8b949e] hover:text-[#e6edf3]"
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className='relative z-10'>{link.label}</span>
                  {activeSection === link.href.replace("#", "") && (
                    <motion.div
                      className='absolute inset-0 bg-white/5 rounded-full'
                      layoutId='navBackground'
                      transition={MotionTokens.transition.premium}
                    />
                  )}
                </motion.button>
              ))}
            </div>

            {/* Resume Button */}
            <div className='hidden md:block'>
              <motion.a
                href='/resume.pdf'
                target='_blank'
                className='px-5 py-2 text-sm font-semibold text-[#0a0e14] bg-[#00ff9f] rounded-full
                  hover:shadow-[0_0_20px_rgba(0,255,159,0.3)] transition-all'
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                Resume
              </motion.a>
            </div>

            {/* Mobile Menu Button */}
            <motion.button
              className='md:hidden p-2 text-[#8b949e] hover:text-[#e6edf3]'
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              whileTap={{ scale: 0.95 }}
            >
              {isMobileMenuOpen ?
                <X className='w-6 h-6' />
              : <Menu className='w-6 h-6' />}
            </motion.button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className='fixed inset-0 z-40 md:hidden'
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className='absolute inset-0 bg-black/80 backdrop-blur-md'
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
            />

            <motion.div
              className='absolute top-20 left-4 right-4 bg-[#151b23] border border-white/[0.08] rounded-2xl p-6 shadow-2xl'
              initial={{ y: -20, opacity: 0, scale: 0.95 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: -20, opacity: 0, scale: 0.95 }}
              transition={MotionTokens.transition.premium}
            >
              <div className='flex flex-col gap-2'>
                {navLinks.map((link, index) => (
                  <motion.button
                    key={link.href}
                    onClick={() => scrollToSection(link.href)}
                    className={`flex items-center h-12 px-4 rounded-xl text-[#e6edf3] transition-colors ${
                      activeSection === link.href.replace("#", "") ?
                        "bg-white/10 text-[#00ff9f]"
                      : "hover:bg-white/5"
                    }`}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <Terminal
                      className={`w-4 h-4 mr-3 ${activeSection === link.href.replace("#", "") ? "text-[#00ff9f]" : "text-[#8b949e]"}`}
                    />
                    <span className='font-medium'>{link.label}</span>
                  </motion.button>
                ))}
                <motion.a
                  href='/resume.pdf'
                  target='_blank'
                  className='flex items-center justify-center h-12 mt-4 px-4 text-[#0a0e14] bg-[#00ff9f] 
                    rounded-xl font-bold shadow-lg'
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  Resume
                </motion.a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
