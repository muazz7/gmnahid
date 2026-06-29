'use client';

import { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { HiOutlineCalendarDays } from 'react-icons/hi2';
import { supabase, type Invitation } from '@/lib/supabase';
import confetti from 'canvas-confetti';

interface Step5Props {
  invitation: Invitation;
  selectedDate: Date | null;
  selectedTime: string | null;
  selectedVibes: string[];
}

export default function Step5Ticket({
  invitation,
  selectedDate,
  selectedTime,
  selectedVibes,
}: Step5Props) {
  const [saved, setSaved] = useState(invitation.status === 'accepted');
  const isSavingRef = useRef(false);

  useEffect(() => {
    if (saved || isSavingRef.current) return;
    if (!selectedDate) return;

    const saveData = async () => {
      isSavingRef.current = true;
      const dateStr = selectedDate.toISOString().split('T')[0];
      try {
        await supabase
          .from('invitations')
          .update({
            status: 'accepted',
            selected_date: dateStr,
            selected_time: selectedTime,
            selected_vibe: selectedVibes,
            responded_at: new Date().toISOString(),
          })
          .eq('id', invitation.id);

        setSaved(true);
        confetti({
          particleCount: 120,
          spread: 80,
          origin: { y: 0.6 },
          colors: ['#3b82f6', '#8b5cf6', '#e879a8', '#60a5fa', '#f9a8d4'],
        });
      } catch (err) {
        console.error('Failed to save:', err);
      } finally {
        isSavingRef.current = false;
      }
    };
    saveData();
  }, [invitation.id, saved, selectedDate, selectedTime, selectedVibes]);

  const formatDateLong = (date: Date | null) => {
    if (!date) {
      if (invitation.selected_date) {
        return new Date(invitation.selected_date + 'T00:00:00').toLocaleDateString('en-US', {
          weekday: 'long', month: 'long', day: 'numeric', year: 'numeric',
        });
      }
      return 'To Be Scheduled';
    }
    return date.toLocaleDateString('en-US', {
      weekday: 'long', month: 'long', day: 'numeric', year: 'numeric',
    });
  };

  const displayTime = selectedTime || invitation.selected_time || 'TBD';
  const displayVibes = selectedVibes.length > 0 ? selectedVibes : invitation.selected_vibe || [];

  const generateICSFile = () => {
    const date = selectedDate || (invitation.selected_date ? new Date(invitation.selected_date + 'T00:00:00') : null);
    if (!date) return;
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    let startHour = '18';
    if (displayTime.includes('Sunset') || displayTime.includes('Evening')) startHour = '17';
    else if (displayTime.includes('Night') || displayTime.includes('Dinner')) startHour = '19';
    else if (displayTime.includes('Late')) startHour = '21';
    const dtStart = `${year}${month}${day}T${startHour}0000`;
    const endHour = String(parseInt(startHour) + 3).padStart(2, '0');
    const dtEnd = `${year}${month}${day}T${endHour}0000`;
    const vibeStr = displayVibes.join(', ');
    const ics = [
      'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Date Invitation//EN',
      'BEGIN:VEVENT', `DTSTART:${dtStart}`, `DTEND:${dtEnd}`,
      `SUMMARY:Date with ${invitation.name} ✨`,
      `DESCRIPTION:Vibe: ${vibeStr}. Time: ${displayTime}`,
      'END:VEVENT', 'END:VCALENDAR',
    ].join('\r\n');
    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `date-with-${invitation.name.toLowerCase().replace(/\s+/g, '-')}.ics`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -30 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="text-center py-10 sm:py-16 px-4"
    >
      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1, duration: 0.5 }}
        className="mb-10"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 200, damping: 15 }}
          className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-500 shadow-lg shadow-blue-500/20 mb-5"
        >
          <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
          </svg>
        </motion.div>
        <h2 className="text-[clamp(1.8rem,6vw,2.8rem)] font-bold gradient-text mb-1 leading-tight tracking-tight">
          It&apos;s a date!
        </h2>
        <p className="text-muted text-sm">See you then ✨</p>
      </motion.div>

      {/* Boarding Pass Ticket */}
      <motion.div
        initial={{ opacity: 0, y: 20, rotateX: 8 }}
        animate={{ opacity: 1, y: 0, rotateX: 0 }}
        transition={{ delay: 0.3, duration: 0.6, type: 'spring', stiffness: 100, damping: 15 }}
        className="max-w-sm mx-auto"
        style={{ perspective: '1200px' }}
      >
        <div className="glass-strong rounded-3xl overflow-hidden">
          {/* Header */}
          <div className="p-7 pb-5 text-left">
            <div className="flex justify-between items-center mb-3">
              <span className="text-[11px] text-blue-500 uppercase tracking-widest font-bold">
                Date Night Ticket
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-green-50 border border-green-100 text-[11px] text-green-600 font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
                Confirmed
              </span>
            </div>
            <h3 className="text-2xl font-bold text-foreground tracking-tight leading-tight">
              {invitation.name}
            </h3>
          </div>

          {/* Perforation */}
          <div className="relative h-6 flex items-center">
            <div className="absolute left-[-6px] w-3 h-6 rounded-r-full" style={{ background: '#f5f0eb' }} />
            <div className="flex-1 border-t-2 border-dashed border-black/5 mx-6" />
            <div className="absolute right-[-6px] w-3 h-6 rounded-l-full" style={{ background: '#f5f0eb' }} />
          </div>

          {/* Body */}
          <div className="p-7 pt-4 space-y-5 text-left">
            <div>
              <p className="text-[11px] text-muted uppercase tracking-widest font-bold mb-1.5">Date</p>
              <p className="text-[15px] font-semibold text-foreground">
                {formatDateLong(selectedDate)}
              </p>
            </div>

            <div>
              <p className="text-[11px] text-muted uppercase tracking-widest font-bold mb-1.5">Time</p>
              <p className="text-[15px] font-semibold text-foreground">{displayTime}</p>
            </div>

            {displayVibes.length > 0 && (
              <div>
                <p className="text-[11px] text-muted uppercase tracking-widest font-bold mb-2">Vibe</p>
                <div className="flex flex-wrap gap-1.5">
                  {displayVibes.map((vibe) => (
                    <span
                      key={vibe}
                      className="px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-[11px] font-semibold"
                    >
                      {vibe}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Deterministic Barcode */}
            <div className="pt-5 border-t border-black/5 mt-2">
              <div className="flex items-end justify-between">
                <div className="flex gap-[2px] items-end">
                  {Array.from({ length: 36 }, (_, i) => {
                    const charCode = invitation.id.charCodeAt(i % invitation.id.length) || 0;
                    const height = 10 + ((charCode + i * 3) % 18);
                    return (
                      <div
                        key={i}
                        className="bg-foreground/10 rounded-full"
                        style={{ width: '1.5px', height: `${height}px` }}
                      />
                    );
                  })}
                </div>
                <p className="text-[9px] text-muted/50 font-mono tracking-widest">
                  {invitation.id.slice(0, 8).toUpperCase()}
                </p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Add to Calendar */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
        className="mt-8"
      >
        <button
          onClick={generateICSFile}
          className="btn-ghost text-sm"
        >
          <HiOutlineCalendarDays className="w-4 h-4 text-blue-500" />
          Add to Calendar
        </button>
      </motion.div>
    </motion.div>
  );
}
