'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HiOutlineArrowPath, HiOutlineClock, HiOutlineCheckCircle, HiOutlineXCircle, HiOutlineXMark } from 'react-icons/hi2';
import type { Invitation } from '@/lib/supabase';

interface ResponseTrackerProps {
  invitations: Invitation[];
  loading: boolean;
  onRefresh: () => void;
}

export default function ResponseTracker({ invitations, loading, onRefresh }: ResponseTrackerProps) {
  const [selectedInvitation, setSelectedInvitation] = useState<Invitation | null>(null);

  const getStatusBadge = (status: string) => {
    const configs: Record<string, { icon: typeof HiOutlineCheckCircle; label: string; bg: string; text: string; border: string; dot: string }> = {
      accepted: { icon: HiOutlineCheckCircle, label: 'Accepted', bg: 'bg-green-50', text: 'text-green-600', border: 'border-green-100/50', dot: 'bg-green-400' },
      declined: { icon: HiOutlineXCircle, label: 'Declined', bg: 'bg-red-50', text: 'text-red-500', border: 'border-red-100/50', dot: 'bg-red-400' },
      pending: { icon: HiOutlineClock, label: 'Pending', bg: 'bg-amber-50', text: 'text-amber-600', border: 'border-amber-100/50', dot: 'bg-amber-400' },
    };
    const cfg = configs[status] || configs.pending;
    return (
      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[10px] font-semibold tracking-wide ${cfg.bg} ${cfg.text} ${cfg.border}`}>
        <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
        {cfg.label}
      </span>
    );
  };

  const formatDate = (dateStr: string) =>
    new Date(dateStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

  const formatDateFull = (dateStr: string) =>
    new Date(dateStr).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });

  return (
    <div className="space-y-5">
      {/* Table Card */}
      <motion.div
        className="glass-strong rounded-[24px] overflow-hidden relative"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/80 to-transparent z-10" />

        <div className="flex items-center justify-between p-6 border-b border-foreground/5">
          <div>
            <h2 className="text-base font-bold text-foreground tracking-tight">All Responses</h2>
            <p className="text-muted text-[12px] mt-0.5">{invitations.length} invitation{invitations.length !== 1 ? 's' : ''}</p>
          </div>
          <motion.button
            onClick={onRefresh}
            whileHover={{ scale: 1.08, rotate: 90 }}
            whileTap={{ scale: 0.92 }}
            disabled={loading}
            className="p-2.5 rounded-xl text-muted hover:text-primary hover:bg-primary-soft/30 transition-all disabled:opacity-25 cursor-pointer"
          >
            <HiOutlineArrowPath className={`w-[18px] h-[18px] ${loading ? 'animate-spin' : ''}`} />
          </motion.button>
        </div>

        <div className="overflow-x-auto">
          {loading ? (
            <div className="p-16 text-center">
              <motion.p animate={{ opacity: [0.3, 0.7, 0.3] }} transition={{ duration: 1.5, repeat: Infinity }} className="text-muted text-sm">Loading…</motion.p>
            </div>
          ) : invitations.length === 0 ? (
            <div className="p-16 text-center">
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                className="w-12 h-12 rounded-full bg-primary-soft/20 flex items-center justify-center mx-auto mb-3"
              >
                <span className="text-lg">📭</span>
              </motion.div>
              <p className="text-muted/50 text-sm">No invitations yet</p>
              <p className="text-muted/30 text-[12px] mt-1">Create your first one above</p>
            </div>
          ) : (
            <table className="w-full">
              <thead>
                <tr className="border-b border-foreground/4">
                  {['Name', 'Status', 'Date', 'Time', 'Vibe', 'Created'].map((h, i) => (
                    <th key={h} className={`text-left text-[10px] font-bold text-muted uppercase tracking-widest px-6 py-3 ${i >= 2 && i <= 3 ? 'hidden md:table-cell' : ''} ${i === 4 ? 'hidden lg:table-cell' : ''} ${i === 5 ? 'hidden sm:table-cell' : ''}`}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {invitations.map((inv, i) => (
                  <motion.tr
                    key={inv.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.035, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    className="border-b border-foreground/3 hover:bg-white/30 transition-colors duration-200 cursor-pointer md:cursor-default"
                    onClick={() => {
                      // Only open detail popup on mobile (< md breakpoint)
                      if (window.innerWidth < 768) {
                        setSelectedInvitation(inv);
                      }
                    }}
                  >
                    <td className="px-6 py-4 text-[13px] font-semibold text-foreground">{inv.name}</td>
                    <td className="px-6 py-4">{getStatusBadge(inv.status)}</td>
                    <td className="px-6 py-4 text-[13px] text-muted hidden md:table-cell">{inv.selected_date ? formatDate(inv.selected_date) : '—'}</td>
                    <td className="px-6 py-4 text-[13px] text-muted hidden md:table-cell">{inv.selected_time || '—'}</td>
                    <td className="px-6 py-4 hidden lg:table-cell">
                      {inv.selected_vibe ? (
                        <div className="flex flex-wrap gap-1">
                          {inv.selected_vibe.map((v) => (
                            <span key={v} className="px-2 py-0.5 rounded-md bg-primary-soft/40 border border-primary/6 text-primary text-[10px] font-medium">{v}</span>
                          ))}
                        </div>
                      ) : <span className="text-muted/25">—</span>}
                    </td>
                    <td className="px-6 py-4 text-[13px] text-muted hidden sm:table-cell">{formatDate(inv.created_at)}</td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </motion.div>

      {/* ─── Mobile Detail Modal ─── */}
      <AnimatePresence>
        {selectedInvitation && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="fixed inset-0 bg-black/20 backdrop-blur-sm z-50"
              onClick={() => setSelectedInvitation(null)}
            />

            {/* Sheet */}
            <motion.div
              initial={{ opacity: 0, y: 60, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 40, scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 350, damping: 30 }}
              className="fixed bottom-0 left-0 right-0 z-50 px-3 pb-3 sm:bottom-auto sm:top-1/2 sm:left-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2 sm:px-0 sm:pb-0 sm:max-w-[380px] sm:w-full"
            >
              <div className="glass-strong rounded-[24px] p-6 relative overflow-hidden">
                {/* Top light */}
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/80 to-transparent" />

                {/* Drag handle (mobile) */}
                <div className="flex justify-center mb-4 sm:hidden">
                  <div className="w-10 h-1 rounded-full bg-foreground/10" />
                </div>

                {/* Close button */}
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setSelectedInvitation(null)}
                  className="absolute top-4 right-4 p-1.5 rounded-xl text-muted hover:text-foreground hover:bg-black/5 transition-all cursor-pointer"
                >
                  <HiOutlineXMark className="w-4 h-4" />
                </motion.button>

                {/* Header */}
                <div className="mb-5">
                  <motion.h3
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 }}
                    className="text-[17px] font-bold text-foreground tracking-tight"
                  >
                    {selectedInvitation.name}
                  </motion.h3>
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.1 }}
                    className="mt-1.5"
                  >
                    {getStatusBadge(selectedInvitation.status)}
                  </motion.div>
                </div>

                {/* Detail rows */}
                <div className="space-y-3">
                  {[
                    {
                      icon: '📅',
                      label: 'Date',
                      value: selectedInvitation.selected_date
                        ? formatDateFull(selectedInvitation.selected_date)
                        : 'Not selected yet',
                      muted: !selectedInvitation.selected_date,
                    },
                    {
                      icon: '🕐',
                      label: 'Time',
                      value: selectedInvitation.selected_time || 'Not selected yet',
                      muted: !selectedInvitation.selected_time,
                    },
                    {
                      icon: '✨',
                      label: 'Vibe',
                      value: selectedInvitation.selected_vibe?.join(', ') || 'Not selected yet',
                      muted: !selectedInvitation.selected_vibe,
                    },
                    {
                      icon: '📨',
                      label: 'Created',
                      value: formatDateFull(selectedInvitation.created_at),
                      muted: false,
                    },
                  ].map((detail, idx) => (
                    <motion.div
                      key={detail.label}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.08 + idx * 0.06, duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      className="flex items-start gap-3 p-3 rounded-xl bg-white/40 border border-white/60"
                    >
                      <span className="text-base mt-0.5 flex-shrink-0">{detail.icon}</span>
                      <div className="min-w-0">
                        <p className="text-[10px] font-semibold text-muted uppercase tracking-widest">{detail.label}</p>
                        <p className={`text-[13px] mt-0.5 ${detail.muted ? 'text-muted/40 italic' : 'text-foreground font-medium'}`}>
                          {detail.value}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Vibe tags (if present) */}
                {selectedInvitation.selected_vibe && selectedInvitation.selected_vibe.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.35 }}
                    className="flex flex-wrap gap-1.5 mt-4"
                  >
                    {selectedInvitation.selected_vibe.map((v) => (
                      <span key={v} className="px-2.5 py-1 rounded-lg bg-primary-soft/40 border border-primary/8 text-primary text-[11px] font-medium">
                        {v}
                      </span>
                    ))}
                  </motion.div>
                )}

                {/* Bottom light */}
                <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
