'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface LoginFormProps {
  onSuccess: () => void;
}

export default function LoginForm({ onSuccess }: LoginFormProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 900));
    if (username === 'gmnahid' && password === 'NahiD7*7') {
      onSuccess();
    } else {
      setError('Invalid credentials');
      setIsLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center w-full px-4">
      <motion.div
        className="glass-strong rounded-[32px] p-8 sm:p-12 md:p-16 w-full max-w-[540px] relative overflow-hidden"
        initial={{ scale: 0.92, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Subtle top light reflection */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/80 to-transparent" />

        {/* Logo */}
        <div className="text-center mb-10">
          <motion.div
            className="inline-flex items-center justify-center w-16 h-16 rounded-2xl relative overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, #4a90d9, #6366f1)',
              boxShadow: '0 6px 20px rgba(74, 144, 217, 0.25)',
            }}
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          >
            <div className="absolute inset-0 bg-gradient-to-b from-white/25 to-transparent" />
            <svg className="w-8 h-8 text-white relative z-10" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
            </svg>
          </motion.div>

          <h1 className="text-[24px] sm:text-[26px] font-bold text-foreground tracking-tight mt-6">
            Welcome Back
          </h1>
          <p className="text-muted text-[14px] mt-1.5">
            Sign in to your admin portal
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-[11px] font-semibold text-muted uppercase tracking-widest mb-2.5">
              Username
            </label>
            <input
              type="text"
              placeholder="Enter username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="input-premium text-[15px] py-[15px] px-5"
              required
            />
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-muted uppercase tracking-widest mb-2.5">
              Password
            </label>
            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="input-premium text-[15px] py-[15px] px-5"
              required
            />
          </div>

          <AnimatePresence>
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -6, height: 0 }}
                animate={{ opacity: 1, y: 0, height: 'auto' }}
                exit={{ opacity: 0, y: -6, height: 0 }}
                className="overflow-hidden"
              >
                <div className="text-red-600 text-[13px] text-center bg-red-50/80 rounded-xl py-2.5 px-4 border border-red-100/50">
                  {error}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="pt-3">
            <motion.button
              type="submit"
              disabled={isLoading}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              className="btn-primary w-full py-4 text-[15px] relative overflow-hidden"
            >
              {/* Inner shine */}
              <div className="absolute inset-0 bg-gradient-to-b from-white/15 via-transparent to-transparent pointer-events-none" />
              <span className="relative z-10">
                {isLoading ? (
                  <span className="inline-flex items-center gap-2">
                    <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" className="opacity-15" />
                      <path d="M4 12a8 8 0 018-8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                    Signing in…
                  </span>
                ) : 'Sign In'}
              </span>
            </motion.button>
          </div>
        </form>

        {/* Bottom light reflection */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />
      </motion.div>
    </div>
  );
}
