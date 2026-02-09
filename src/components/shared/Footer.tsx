"use client";

import { motion } from "framer-motion";
import { Terminal } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className='relative py-12 md:py-16 px-4 md:px-6 bg-[#0a0e14] tech-grid border-t border-white/5'>
      <div className='container max-w-6xl mx-auto'>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 items-start md:items-end mb-12'>
          {/* Brand/System ID */}
          <div className='space-y-4 text-left'>
            <motion.div
              className='flex items-center gap-3 text-white font-mono'
              whileHover={{ scale: 1.02 }}
            >
              <div className='w-8 h-8 bg-[#00ff9f]/10 border border-[#00ff9f]/40 border-notched flex items-center justify-center'>
                <Terminal className='w-4 h-4 text-[#00ff9f]' />
              </div>
              <div className='flex flex-col'>
                <span className='label-tech text-[10px] tracking-[0.2em] font-black'>
                  shashank<span className='text-[#00ff9f]'>.nu</span>
                </span>
                <span className='label-tech text-[6px] opacity-40 uppercase italic'>
                  Core_Architect_v4.0
                </span>
              </div>
            </motion.div>
            <p className='label-tech text-[8px] text-[#8b949e] leading-relaxed max-w-[200px] uppercase'>
              ENGINEERED FOR PRECISION. <br />
              DESIGNED FOR IMPACT.
            </p>
          </div>

          {/* System Status Readout */}
          <div className='bg-[#0d1117] border border-white/5 p-4 border-notched relative group w-fit md:w-full'>
            <div className='absolute top-0 left-0 w-1 h-full bg-[#00ff9f]/20 group-hover:bg-[#00ff9f]/40 transition-colors' />
            <div className='space-y-2'>
              <div className='flex items-center gap-2 label-tech text-[8px] text-[#00ff9f] uppercase'>
                <span className='w-1.5 h-1.5 rounded-full bg-[#00ff9f] animate-pulse' />
                UPLINK_STABLE // 99.9% UPTIME
              </div>
              <div className='label-tech text-[6px] text-[#8b949e] uppercase'>
                SYSTEM_LATENCY: 14MS <br />
                ENVIRONMENT: PRODUCTION
              </div>
            </div>
          </div>

          {/* Credits / Metadata */}
          <div className='md:text-right space-y-2'>
            <div className='label-tech text-[8px] text-[#8b949e] uppercase'>
              HANDCRAFTED BY <span className='text-white'>SHASHANK N U</span>
            </div>
            <div className='label-tech text-[8px] text-[#8b949e] flex items-center md:justify-end gap-2 uppercase'>
              © {currentYear} ALL_RIGHTS_RESERVED{" "}
              <div className='w-2 h-px bg-white/20' />
            </div>
          </div>
        </div>

        {/* Industrial Footer Bottom */}
        <div className='pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 md:gap-4'>
          <div className='flex flex-wrap gap-4'>
            {["PRIVACY_POLICY", "TERM_REFS", "LICENSE.txt"].map((link) => (
              <span
                key={link}
                className='label-tech text-[6px] text-[#8b949e] hover:text-[#00ff9f] cursor-pointer transition-colors tracking-widest uppercase'
              >
                {link}
              </span>
            ))}
          </div>

          <div className='label-tech text-[6px] text-[#8b949e] opacity-20 uppercase'>
            SECURED_BY_AES256 // ENCRYPTED_CONNECTION_IDENTIFIED
          </div>
        </div>
      </div>
    </footer>
  );
}
