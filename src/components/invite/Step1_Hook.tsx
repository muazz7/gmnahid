'use client';

import { useState, useCallback, useRef } from 'react';
import { motion } from 'motion/react';
import confetti from 'canvas-confetti';

interface Step1Props {
  name: string;
  customMessage: string | null;
  question: string;
  onYes: () => void;
}

export default function Step1Hook({ name, customMessage, question, onYes }: Step1Props) {
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });
  const [noEvadeCount, setNoEvadeCount] = useState(0);
  const [yesClicked, setYesClicked] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const evadeNo = useCallback(() => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const maxX = Math.min(rect.width * 0.4, 160);
    const maxY = Math.min(rect.height * 0.3, 120);
    const newX = (Math.random() - 0.5) * maxX * 2;
    const newY = (Math.random() - 0.5) * maxY * 2;
    setNoPos({ x: newX, y: newY });
    setNoEvadeCount((c) => c + 1);
  }, []);

  const handleYes = () => {
    if (yesClicked) return;
    setYesClicked(true);

    const end = Date.now() + 2200;
    const frame = () => {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.65 },
        colors: ['#3b82f6', '#8b5cf6', '#e879a8', '#60a5fa', '#f9a8d4'],
        scalar: 1.2,
      });
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.65 },
        colors: ['#3b82f6', '#8b5cf6', '#e879a8', '#60a5fa', '#f9a8d4'],
        scalar: 1.2,
      });
      if (Date.now() < end) requestAnimationFrame(frame);
    };
    frame();
    setTimeout(onYes, 1800);
  };

  const noLabels = [
    'No',
    'Are you sure? 🥺',
    'Think again… 💙',
    'Pretty please? 🥹',
    "Can't click me! 😜",
    'Haha nice try! 💃',
    'Just say yes! ✨',
  ];

  const msgDelay = customMessage ? 1.2 : 0;

  return (
    <motion.div
      ref={containerRef}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.6 }}
      className="text-center py-14 sm:py-20 relative min-h-[80vh] flex flex-col items-center justify-center px-6"
    >
      {/* Greeting */}
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="text-muted text-sm tracking-widest uppercase font-medium mb-4"
      >
        Hey there
      </motion.p>

      {/* Name — hero display */}
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="text-[clamp(3rem,10vw,5.5rem)] font-bold gradient-text leading-[1.05] mb-6 tracking-tight"
      >
        {name}
      </motion.h1>

      {/* Custom message */}
      {customMessage && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="glass-card rounded-2xl py-4 px-6 max-w-sm mx-auto mb-10"
        >
          <p className="text-foreground/70 text-[15px] sm:text-base italic leading-relaxed">
            &ldquo;{customMessage}&rdquo;
          </p>
        </motion.div>
      )}

      {/* Question */}
      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.0 + msgDelay, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="text-[clamp(1.1rem,3.5vw,1.6rem)] font-semibold text-foreground/85 mb-14 leading-snug max-w-md"
      >
        {question}
      </motion.h2>

      {/* Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.6 + msgDelay, duration: 0.7 }}
        className="flex items-center justify-center gap-4 sm:gap-5 relative"
      >
        {/* Yes Button */}
        <motion.button
          onClick={handleYes}
          disabled={yesClicked}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          className="relative px-10 sm:px-14 py-4 sm:py-5 rounded-2xl text-white text-lg sm:text-xl font-bold cursor-pointer disabled:opacity-80 disabled:cursor-default overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, #3b82f6 0%, #6366f1 50%, #8b5cf6 100%)',
            boxShadow: '0 8px 30px rgba(59, 130, 246, 0.3), 0 2px 8px rgba(99, 102, 241, 0.2)',
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-white/20 via-transparent to-transparent pointer-events-none" />
          <span className="relative z-10">Yes! ❤️</span>
        </motion.button>

        {/* Evasive No Button */}
        <motion.button
          animate={{ x: noPos.x, y: noPos.y }}
          transition={{ type: 'spring', stiffness: 350, damping: 22 }}
          onMouseEnter={evadeNo}
          onTouchStart={evadeNo}
          className="px-7 sm:px-9 py-4 sm:py-5 rounded-2xl glass-card text-foreground/60 hover:text-foreground text-base sm:text-lg cursor-pointer whitespace-nowrap transition-colors duration-300 font-medium"
        >
          {noLabels[Math.min(noEvadeCount, noLabels.length - 1)]}
        </motion.button>
      </motion.div>

      {noEvadeCount >= 3 && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-muted/40 text-xs mt-12 tracking-wider"
        >
          Hint: The answer is always yes ✨
        </motion.p>
      )}
    </motion.div>
  );
}
