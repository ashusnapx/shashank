"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const terminalLines = [
  "INITIALIZING_CORE_SYSTEMS...",
  "LOADING_TEST_SUITE_A_101...",
  "SCANNING_ENVIRONMENT: SAP_CLOUD",
  "IDENTITY_VERIFIED: SHASHANK_N_U",
  "BOOTING_AUTOMATION_ENGINE...",
  "CONNECTING_TO_NODES...",
  "SUCCESS: HANDSHAKE_COMPLETE",
  "EXECUTING: AstraTestX.run()",
  "> [PASS] UI_INTEGRITY_CHECK",
  "> [PASS] API_ENDPOINT_VALIDATION",
  "> [WARN] LATENCY_SPIKE_DETECTED (34ms)",
  "RECALIBRATING_PROBES...",
  "STABLE: READY_FOR_DEPLOYMENT",
  "LISTENING_FOR_INPUT...",
];

export default function LiveTerminal() {
  const [lines, setLines] = useState<string[]>([]);

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setLines((prev) => {
        const next = [...prev, terminalLines[index]];
        if (next.length > 5) next.shift();
        return next;
      });
      index = (index + 1) % terminalLines.length;
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className='w-full bg-[#0a0e14]/80 backdrop-blur-xl border border-white/10 rounded-lg p-4 font-mono overflow-hidden h-40 relative border-notched'>
      <div className='flex items-center gap-2 mb-3 border-b border-white/10 pb-2'>
        <div className='flex gap-1'>
          <div className='w-2 h-2 rounded-full bg-red-500/50' />
          <div className='w-2 h-2 rounded-full bg-yellow-500/50' />
          <div className='w-2 h-2 rounded-full bg-green-500/50' />
        </div>
        <span className='label-tech text-[7px] opacity-40'>
          ssh --shashank@nucleus
        </span>
      </div>

      <div className='space-y-1'>
        <AnimatePresence mode='popLayout'>
          {lines.map((line, i) => (
            <motion.p
              key={`${line}-${i}`}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className={`text-[9px] md:text-[10px] ${
                line.startsWith(">") ? "text-[#00ff9f]"
                : line.includes("WARN") ? "text-[#ffb86c]"
                : "text-[#8b949e]"
              }`}
            >
              <span className='opacity-30 mr-2'>
                [{new Date().toLocaleTimeString([], { hour12: false })}]
              </span>
              {line}
            </motion.p>
          ))}
        </AnimatePresence>
        <motion.div
          animate={{ opacity: [0, 1, 0] }}
          transition={{ duration: 0.8, repeat: Infinity }}
          className='w-1.5 h-3 bg-[#00ff9f]/50 inline-block ml-1'
        />
      </div>

      {/* Background Glow */}
      <div className='absolute bottom-0 right-0 w-32 h-32 bg-[#00ff9f]/5 blur-[60px] pointer-events-none' />
    </div>
  );
}
