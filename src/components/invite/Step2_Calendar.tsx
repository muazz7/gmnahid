'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HiOutlineChevronLeft, HiOutlineChevronRight } from 'react-icons/hi2';

interface Step2Props {
  onSelect: (date: Date) => void;
}

const DAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

export default function Step2Calendar({ onSelect }: Step2Props) {
  const today = useMemo(() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  }, []);

  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [currentYear, setCurrentYear] = useState(today.getFullYear());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [direction, setDirection] = useState(0);

  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay();

  const prevMonth = () => {
    setDirection(-1);
    if (currentMonth === 0) { setCurrentMonth(11); setCurrentYear(currentYear - 1); }
    else setCurrentMonth(currentMonth - 1);
  };

  const nextMonth = () => {
    setDirection(1);
    if (currentMonth === 11) { setCurrentMonth(0); setCurrentYear(currentYear + 1); }
    else setCurrentMonth(currentMonth + 1);
  };

  const isDatePast = (day: number) => {
    const d = new Date(currentYear, currentMonth, day);
    d.setHours(0, 0, 0, 0);
    return d < today;
  };

  const isToday = (day: number) =>
    day === today.getDate() && currentMonth === today.getMonth() && currentYear === today.getFullYear();

  const isSelected = (day: number) =>
    selectedDate !== null && day === selectedDate.getDate() && currentMonth === selectedDate.getMonth() && currentYear === selectedDate.getFullYear();

  const canGoPrev = () => currentYear > today.getFullYear() || (currentYear === today.getFullYear() && currentMonth > today.getMonth());

  const handleSelect = (day: number) => {
    if (isDatePast(day)) return;
    setSelectedDate(new Date(currentYear, currentMonth, day));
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
        When are you free?
      </motion.h2>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.25 }}
        className="text-muted text-sm mb-10"
      >
        Pick a date that works for you
      </motion.p>

      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.15, duration: 0.4 }}
        className="glass-strong rounded-3xl p-6 sm:p-8 max-w-[360px] mx-auto"
      >
        {/* Month Navigation */}
        <div className="flex items-center justify-between mb-6">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={prevMonth}
            disabled={!canGoPrev()}
            className="w-9 h-9 rounded-xl flex items-center justify-center text-muted hover:text-foreground hover:bg-black/3 transition-all disabled:opacity-15 disabled:cursor-not-allowed cursor-pointer"
          >
            <HiOutlineChevronLeft className="w-4 h-4" />
          </motion.button>

          <AnimatePresence mode="wait">
            <motion.h3
              key={`${currentMonth}-${currentYear}`}
              initial={{ opacity: 0, x: direction * 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -direction * 12 }}
              transition={{ duration: 0.15 }}
              className="text-base font-semibold text-foreground tracking-tight"
            >
              {MONTHS[currentMonth]} {currentYear}
            </motion.h3>
          </AnimatePresence>

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={nextMonth}
            className="w-9 h-9 rounded-xl flex items-center justify-center text-muted hover:text-foreground hover:bg-black/3 transition-all cursor-pointer"
          >
            <HiOutlineChevronRight className="w-4 h-4" />
          </motion.button>
        </div>

        {/* Day Headers */}
        <div className="grid grid-cols-7 mb-2">
          {DAYS.map((day, i) => (
            <div key={`${day}-${i}`} className="text-[11px] text-muted font-semibold py-2 uppercase tracking-wider">
              {day}
            </div>
          ))}
        </div>

        {/* Day Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${currentMonth}-${currentYear}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.12 }}
            className="grid grid-cols-7 gap-1"
          >
            {Array.from({ length: firstDayOfMonth }, (_, i) => (
              <div key={`b-${i}`} className="aspect-square" />
            ))}
            {Array.from({ length: daysInMonth }, (_, i) => i + 1).map((day) => {
              const past = isDatePast(day);
              const sel = isSelected(day);
              const tod = isToday(day);

              return (
                <motion.button
                  key={day}
                  whileHover={!past ? { scale: 1.12 } : undefined}
                  whileTap={!past ? { scale: 0.9 } : undefined}
                  onClick={() => handleSelect(day)}
                  disabled={past}
                  className={`aspect-square rounded-xl flex items-center justify-center text-[13px] font-semibold transition-all duration-200 cursor-pointer relative
                    ${past ? 'text-foreground/15 cursor-not-allowed' : 'text-foreground/70 hover:text-foreground hover:bg-blue-50'}
                    ${sel ? 'text-white' : ''}
                    ${tod && !sel ? 'text-blue-500 font-bold' : ''}
                  `}
                  style={sel ? {
                    background: 'linear-gradient(135deg, #3b82f6, #6366f1)',
                    boxShadow: '0 4px 15px rgba(59, 130, 246, 0.3)',
                  } : undefined}
                >
                  {day}
                  {tod && !sel && (
                    <span className="absolute bottom-1 w-1 h-1 rounded-full bg-blue-400" />
                  )}
                </motion.button>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {/* Confirm */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: selectedDate ? 1 : 0 }}
        className="mt-8"
      >
        {selectedDate && (
          <motion.button
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onSelect(selectedDate)}
            className="btn-primary px-8"
          >
            Continue — {selectedDate.toLocaleDateString('en-US', { weekday: 'short', month: 'long', day: 'numeric' })}
          </motion.button>
        )}
      </motion.div>
    </motion.div>
  );
}
