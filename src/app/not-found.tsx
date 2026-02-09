"use client";

import { motion } from "framer-motion";
import { AlertTriangle, Home, Terminal, RefreshCw } from "lucide-react";
import Link from "next/link";
import Button from "@/components/shared/Button";

export default function NotFound() {
  return (
    <div className='min-h-screen flex items-center justify-center px-6 relative overflow-hidden'>
      {/* Background Grid */}
      <div className='absolute inset-0 grid-background opacity-20' />

      {/* Error Glow */}
      <div className='absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full bg-[#ff5f56]/10 blur-[100px]' />

      <div className='relative z-10 max-w-2xl mx-auto text-center'>
        {/* Error Icon */}
        <motion.div
          className='mb-8'
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", damping: 10 }}
        >
          <div className='w-24 h-24 mx-auto rounded-full bg-[#ff5f56]/10 flex items-center justify-center border border-[#ff5f56]/30'>
            <AlertTriangle className='w-12 h-12 text-[#ff5f56]' />
          </div>
        </motion.div>

        {/* Error Code */}
        <motion.h1
          className='text-8xl md:text-9xl font-bold font-mono text-[#ff5f56] mb-4'
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          404
        </motion.h1>

        {/* Error Message */}
        <motion.div
          className='mb-8'
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <h2 className='text-2xl md:text-3xl font-bold font-mono text-[#e6edf3] mb-2'>
            Test Failed
          </h2>
          <p className='text-[#8b949e]'>
            The page you&apos;re looking for doesn&apos;t exist or has been
            moved.
          </p>
        </motion.div>

        {/* Terminal Error Log */}
        <motion.div
          className='mb-8 p-4 bg-[#151b23] rounded-lg border border-white/[0.08] text-left font-mono text-sm'
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <div className='flex items-center gap-2 mb-3 pb-2 border-b border-white/[0.08]'>
            <Terminal className='w-4 h-4 text-[#ff5f56]' />
            <span className='text-[#8b949e]'>error.log</span>
          </div>
          <p className='text-[#ff5f56]'>
            ✗ FAIL src/pages/requested-page.test.ts
          </p>
          <p className='text-[#8b949e] mt-1'>
            <span className='text-[#ffb86c]'>Error:</span> Page not found in DOM
          </p>
          <p className='text-[#8b949e] text-xs mt-2'>
            at navigate (router.ts:42:15)
          </p>
          <p className='text-[#8b949e] text-xs'>
            at Object.&lt;anonymous&gt; (app.ts:127:3)
          </p>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          className='flex flex-col sm:flex-row items-center justify-center gap-4'
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <Link href='/'>
            <Button
              variant='primary'
              size='lg'
              icon={<Home className='w-5 h-5' />}
              iconPosition='left'
            >
              Back to Home
            </Button>
          </Link>
          <Button
            variant='secondary'
            size='lg'
            icon={<RefreshCw className='w-5 h-5' />}
            iconPosition='left'
            onClick={() => window.location.reload()}
          >
            Re-run Tests
          </Button>
        </motion.div>

        {/* Suggestion */}
        <motion.p
          className='mt-8 text-sm text-[#8b949e]'
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <span className='text-[#00ff9f]'>Tip:</span> Check the URL or navigate
          using the menu above.
        </motion.p>
      </div>
    </div>
  );
}
