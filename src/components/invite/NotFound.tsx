'use client';

import { motion } from 'motion/react';

export default function NotFound() {
  return (
    <div className="flex-1 flex items-center justify-center min-h-screen p-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="glass-strong rounded-3xl p-12 md:p-16 text-center max-w-md"
      >
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          className="mb-8"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-rose-400 to-pink-500 shadow-lg shadow-pink-500/20">
            <span className="text-2xl">💔</span>
          </div>
        </motion.div>

        <h1 className="text-2xl font-bold gradient-text mb-3 tracking-tight">
          Invitation Not Found
        </h1>
        <p className="text-muted text-sm leading-relaxed">
          This invitation link doesn&apos;t exist or may have expired.
          <br />
          Perhaps it was just a dream… ✨
        </p>

        <div className="h-px bg-gradient-to-r from-transparent via-black/5 to-transparent my-8" />

        <motion.a
          href="/"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="btn-ghost text-sm"
        >
          Go Home
        </motion.a>
      </motion.div>
    </div>
  );
}
