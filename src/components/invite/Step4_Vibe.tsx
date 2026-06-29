'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import type { VibeOption } from '@/lib/supabase';

interface Step4Props {
  customOptions?: VibeOption[] | null;
  onSelect: (vibes: string[]) => void;
}

const DEFAULT_VIBE_OPTIONS: VibeOption[] = [
  { label: 'Sushi & Elegance', emoji: '🍣' },
  { label: 'Cozy Coffee & Pastries', emoji: '☕' },
  { label: 'Street Food & Walking', emoji: '🌮' },
  { label: 'Movie & Popcorn', emoji: '🍿' },
  { label: 'Fine Dining', emoji: '🥂' },
];

export default function Step4Vibe({ customOptions, onSelect }: Step4Props) {
  const [selectedLabels, setSelectedLabels] = useState<string[]>([]);

  const options = customOptions && customOptions.length > 0 ? customOptions : DEFAULT_VIBE_OPTIONS;

  const toggle = (label: string) => {
    setSelectedLabels((prev) =>
      prev.includes(label) ? prev.filter((v) => v !== label) : [...prev, label]
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -30 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="text-center py-10 sm:py-16 px-4"
    >
      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.5 }}
        className="text-[clamp(1.5rem,5vw,2.2rem)] font-bold gradient-text mb-2 tracking-tight"
      >
        What&apos;s the vibe?
      </motion.h2>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.25 }}
        className="text-muted text-sm mb-10"
      >
        Pick one or more — whatever feels right
      </motion.p>

      <div className="grid grid-cols-2 gap-3 max-w-md mx-auto">
        {options.map((vibe, i) => {
          const isSelected = selectedLabels.includes(vibe.label);
          const isLastOdd = options.length % 2 !== 0 && i === options.length - 1;

          return (
            <motion.button
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.15 + i * 0.06, type: 'spring', stiffness: 200, damping: 20 }}
              whileHover={{ scale: 1.03, y: -3 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => toggle(vibe.label)}
              className={`relative p-5 sm:p-6 rounded-2xl text-center flex flex-col items-center justify-center transition-all duration-300 cursor-pointer ${
                isSelected
                  ? 'bg-gradient-to-br from-blue-500 to-indigo-500 text-white shadow-lg shadow-blue-500/20 border border-transparent'
                  : 'glass-card hover:shadow-lg hover:shadow-blue-500/5'
              } ${isLastOdd ? 'col-span-2 max-w-[50%] mx-auto' : ''}`}
            >
              {/* Checkmark */}
              <AnimatePresence>
                {isSelected && (
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                    className="absolute top-2.5 right-2.5 w-5 h-5 rounded-full bg-white/25 flex items-center justify-center"
                  >
                    <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" strokeWidth={3.5} stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                  </motion.div>
                )}
              </AnimatePresence>

              <span className="text-2xl sm:text-3xl mb-3 block truncate max-w-full overflow-hidden">
                {vibe.emoji || '✨'}
              </span>
              <p className={`text-[12px] sm:text-[13px] font-semibold leading-snug ${
                isSelected ? 'text-white' : 'text-foreground/80'
              }`}>
                {vibe.label}
              </p>
            </motion.button>
          );
        })}
      </div>

      {/* Confirm */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-10"
      >
        <button
          onClick={() => onSelect(selectedLabels)}
          disabled={selectedLabels.length === 0}
          className="btn-primary min-w-[200px]"
        >
          {selectedLabels.length === 0 ? 'Select at least one' : `Continue (${selectedLabels.length})`}
        </button>
      </motion.div>
    </motion.div>
  );
}
