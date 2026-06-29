'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import type { TimeOption } from '@/lib/supabase';

interface Step3Props {
  customOptions?: TimeOption[] | null;
  onSelect: (time: string) => void;
}

const DEFAULT_TIME_OPTIONS: TimeOption[] = [
  { label: 'Sunset / Evening', description: 'Golden hour magic', emoji: '🌅' },
  { label: 'Night / Dinner', description: 'Under the city lights', emoji: '🌙' },
  { label: 'Late Night / Stargazing', description: 'Counting constellations', emoji: '✨' },
];

export default function Step3Time({ customOptions, onSelect }: Step3Props) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const options = customOptions && customOptions.length > 0 ? customOptions : DEFAULT_TIME_OPTIONS;

  const handleSelect = (index: number, label: string) => {
    setSelectedIndex(index);
    setTimeout(() => onSelect(label), 500);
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
        What time works best?
      </motion.h2>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.25 }}
        className="text-muted text-sm mb-10"
      >
        Choose your preferred time
      </motion.p>

      <div className="grid gap-3 max-w-sm mx-auto">
        {options.map((option, i) => {
          const isSelected = selectedIndex === i;

          return (
            <motion.button
              key={i}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 + i * 0.08, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleSelect(i, option.label)}
              className={`w-full p-5 rounded-2xl text-left flex items-center gap-4 transition-all duration-300 cursor-pointer ${
                isSelected
                  ? 'bg-gradient-to-r from-blue-500 to-indigo-500 text-white shadow-lg shadow-blue-500/25 border border-transparent'
                  : 'glass-card hover:shadow-lg hover:shadow-blue-500/5'
              }`}
            >
              {/* Emoji */}
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 text-xl transition-all duration-300 overflow-hidden ${
                isSelected
                  ? 'bg-white/20'
                  : 'bg-blue-50 border border-blue-100/50'
              }`}>
                <span className="truncate px-1 text-center leading-none">{option.emoji || '✨'}</span>
              </div>

              <div className="flex-1 min-w-0">
                <p className={`font-semibold text-[15px] leading-tight truncate ${
                  isSelected ? 'text-white' : 'text-foreground'
                }`}>
                  {option.label}
                </p>
                {option.description && (
                  <p className={`text-[13px] mt-0.5 leading-snug line-clamp-1 ${
                    isSelected ? 'text-white/70' : 'text-muted'
                  }`}>
                    {option.description}
                  </p>
                )}
              </div>

              {/* Check indicator */}
              {isSelected && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="w-6 h-6 rounded-full bg-white/25 flex items-center justify-center flex-shrink-0"
                >
                  <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                </motion.div>
              )}
            </motion.button>
          );
        })}
      </div>
    </motion.div>
  );
}
