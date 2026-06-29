'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HiOutlineArrowRightOnRectangle } from 'react-icons/hi2';
import { supabase, type Invitation } from '@/lib/supabase';
import GenerateInvitation from './GenerateInvitation';
import ResponseTracker from './ResponseTracker';

interface DashboardProps {
  onLogout: () => void;
}

export default function Dashboard({ onLogout }: DashboardProps) {
  const [activeTab, setActiveTab] = useState<'generate' | 'tracker'>('generate');
  const [invitations, setInvitations] = useState<Invitation[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchInvitations = useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabase.from('invitations').select('*').order('created_at', { ascending: false });
    if (!error && data) setInvitations(data as Invitation[]);
    setLoading(false);
  }, []);

  useEffect(() => { fetchInvitations(); }, [fetchInvitations]);

  const stats = {
    total: invitations.length,
    accepted: invitations.filter((i) => i.status === 'accepted').length,
    pending: invitations.filter((i) => i.status === 'pending').length,
  };

  return (
    <div className="py-6 md:py-10 px-4 sm:px-6 max-w-5xl mx-auto w-full">
      {/* Top Bar — minimal, clean */}
      <motion.div
        className="flex items-center justify-between mb-8"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="flex items-center gap-3">
          {/* Animated heart logo */}
          <motion.div
            className="w-10 h-10 rounded-2xl flex items-center justify-center relative overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, #4a90d9, #6366f1)',
              boxShadow: '0 4px 12px rgba(74, 144, 217, 0.2)',
            }}
            whileHover={{ scale: 1.05, rotate: 3 }}
            transition={{ type: 'spring', stiffness: 300 }}
          >
            <div className="absolute inset-0 bg-gradient-to-b from-white/20 to-transparent" />
            <svg className="w-5 h-5 text-white relative z-10" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
            </svg>
          </motion.div>
          <div>
            <h1 className="text-lg font-bold text-foreground tracking-tight leading-none">
              Date Studio
            </h1>
            <p className="text-xs text-muted mt-0.5">Create & manage invitations</p>
          </div>
        </div>

        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={onLogout}
          className="flex items-center gap-2 text-xs text-muted hover:text-foreground transition-colors cursor-pointer px-3 py-2 rounded-lg hover:bg-black/3"
        >
          <HiOutlineArrowRightOnRectangle className="w-4 h-4" />
          <span className="hidden sm:inline">Sign out</span>
        </motion.button>
      </motion.div>

      {/* Stats Overview Row — with live numbers */}
      <div className="grid grid-cols-3 gap-3 mb-8">
        <StatsCard label="Total Sent" icon="📨" value={stats.total} gradient="from-blue-500/10 to-indigo-500/10" valueColor="text-foreground" delay={0} />
        <StatsCard label="Accepted" icon="💙" value={stats.accepted} gradient="from-green-500/10 to-emerald-500/10" valueColor="text-green-600" delay={0.06} />
        <StatsCard label="Pending" icon="⏳" value={stats.pending} gradient="from-amber-500/10 to-orange-500/10" valueColor="text-amber-600" delay={0.12} />
      </div>

      {/* Tab Switcher — elevated, modern */}
      <motion.div
        className="mb-8"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.18, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="glass-card rounded-2xl p-1.5 inline-flex gap-1">
          <TabButton
            active={activeTab === 'generate'}
            onClick={() => setActiveTab('generate')}
            icon={
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
              </svg>
            }
            label="Create"
            labelFull="New Invitation"
          />
          <TabButton
            active={activeTab === 'tracker'}
            onClick={() => setActiveTab('tracker')}
            icon={
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />
              </svg>
            }
            label="Tracker"
            labelFull="All Responses"
          />
        </div>
      </motion.div>

      {/* Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10, filter: 'blur(4px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, y: -10, filter: 'blur(4px)' }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          {activeTab === 'generate' ? <GenerateInvitation /> : <ResponseTracker invitations={invitations} loading={loading} onRefresh={fetchInvitations} />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/* ─── Sub-components ──────────────────────────────────── */

function StatsCard({ label, icon, value, gradient, valueColor, delay = 0 }: {
  label: string;
  icon: string;
  value: number;
  gradient: string;
  valueColor: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -3, scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20, delay }}
      className="glass-card rounded-2xl p-4 sm:p-5 cursor-default"
    >
      <div className="flex items-center justify-between mb-3">
        <motion.div
          className={`w-9 h-9 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center`}
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: delay + 0.1, type: 'spring', stiffness: 350, damping: 15 }}
        >
          <span className="text-base">{icon}</span>
        </motion.div>
        <motion.p
          className={`text-2xl sm:text-3xl font-bold ${valueColor} tabular-nums`}
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: delay + 0.15, type: 'spring', stiffness: 300, damping: 20 }}
          key={value}
        >
          {value}
        </motion.p>
      </div>
      <p className="text-xs font-medium text-muted uppercase tracking-wider">{label}</p>
    </motion.div>
  );
}

function TabButton({ active, onClick, icon, label, labelFull }: {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
  labelFull: string;
}) {
  return (
    <button
      onClick={onClick}
      className={`relative flex items-center justify-center gap-2 py-2.5 px-5 rounded-xl text-sm font-semibold transition-all duration-300 cursor-pointer overflow-hidden ${
        active
          ? 'text-white'
          : 'text-muted hover:text-foreground'
      }`}
    >
      {active && (
        <motion.div
          layoutId="activeTab"
          className="absolute inset-0 rounded-xl"
          style={{
            background: 'linear-gradient(135deg, #4a90d9, #6366f1)',
            boxShadow: '0 4px 12px rgba(74, 144, 217, 0.25)',
          }}
          transition={{ type: 'spring', stiffness: 400, damping: 30 }}
        />
      )}
      {active && <div className="absolute inset-0 rounded-xl bg-gradient-to-b from-white/15 to-transparent" />}
      <span className="relative z-10">{icon}</span>
      <span className="relative z-10 sm:hidden">{label}</span>
      <span className="relative z-10 hidden sm:inline">{labelFull}</span>
    </button>
  );
}
