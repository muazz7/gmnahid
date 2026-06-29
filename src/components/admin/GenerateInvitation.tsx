'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  HiOutlineClipboardDocument,
  HiOutlineCheck,
  HiOutlinePaperAirplane,
  HiOutlinePlus,
  HiOutlineXMark,
  HiOutlineSparkles,
  HiOutlineChatBubbleBottomCenterText,
  HiOutlineClock,
  HiOutlineMusicalNote,
} from 'react-icons/hi2';
import { supabase, type TimeOption, type VibeOption } from '@/lib/supabase';

const DEFAULT_TIME_OPTIONS: TimeOption[] = [
  { label: 'Sunset / Evening', description: 'Golden hour magic', emoji: '🌅' },
  { label: 'Night / Dinner', description: 'Under the city lights', emoji: '🌙' },
  { label: 'Late Night / Stargazing', description: 'Counting constellations', emoji: '✨' },
];

const DEFAULT_VIBE_OPTIONS: VibeOption[] = [
  { label: 'Sushi & Elegance', emoji: '🍣' },
  { label: 'Cozy Coffee & Pastries', emoji: '☕' },
  { label: 'Street Food & Walking', emoji: '🌮' },
  { label: 'Movie & Popcorn', emoji: '🍿' },
  { label: 'Fine Dining', emoji: '🥂' },
];

export default function GenerateInvitation() {
  const [name, setName] = useState('');
  const [customMessage, setCustomMessage] = useState('');
  const [generatedUrl, setGeneratedUrl] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');

  const [showAdvanced, setShowAdvanced] = useState(false);
  const [useCustomQuestion, setUseCustomQuestion] = useState(false);
  const [customQuestion, setCustomQuestion] = useState('');
  const [useCustomTimes, setUseCustomTimes] = useState(false);
  const [customTimes, setCustomTimes] = useState<TimeOption[]>([...DEFAULT_TIME_OPTIONS]);
  const [useCustomVibes, setUseCustomVibes] = useState(false);
  const [customVibes, setCustomVibes] = useState<VibeOption[]>([...DEFAULT_VIBE_OPTIONS]);

  const handleToggleTimes = () => {
    if (!useCustomTimes) {
      // Pre-fill with defaults when enabling
      setCustomTimes([...DEFAULT_TIME_OPTIONS]);
    }
    setUseCustomTimes(!useCustomTimes);
  };

  const handleToggleVibes = () => {
    if (!useCustomVibes) {
      // Pre-fill with defaults when enabling
      setCustomVibes([...DEFAULT_VIBE_OPTIONS]);
    }
    setUseCustomVibes(!useCustomVibes);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);
    try {
      const payload: Record<string, unknown> = {
        name: name.trim(),
        custom_message: customMessage.trim() || null,
      };
      if (useCustomQuestion && customQuestion.trim()) payload.custom_question = customQuestion.trim();
      if (useCustomTimes) {
        const validTimes = customTimes.filter((t) => t.label.trim());
        if (validTimes.length > 0) payload.custom_time_options = validTimes;
      }
      if (useCustomVibes) {
        const validVibes = customVibes.filter((v) => v.label.trim());
        if (validVibes.length > 0) payload.custom_vibe_options = validVibes;
      }



      const { data, error: dbError } = await supabase
        .from('invitations')
        .insert(payload)
        .select('id')
        .single();

      if (dbError) throw dbError;
      const url = `${window.location.origin}/invite/${data.id}`;
      setGeneratedUrl(url);
      setName('');
      setCustomMessage('');
      setShowAdvanced(false);
      setUseCustomQuestion(false);
      setCustomQuestion('');
      setUseCustomTimes(false);
      setCustomTimes([...DEFAULT_TIME_OPTIONS]);
      setUseCustomVibes(false);
      setCustomVibes([...DEFAULT_VIBE_OPTIONS]);
    } catch (err) {
      setError('Failed to create invitation. Please try again.');
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(generatedUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const addTimeOption = () => setCustomTimes([...customTimes, { label: '', description: '', emoji: '' }]);
  const removeTimeOption = (i: number) => setCustomTimes(customTimes.filter((_, idx) => idx !== i));
  const updateTimeOption = (i: number, field: keyof TimeOption, val: string) => {
    const next = [...customTimes];
    next[i] = { ...next[i], [field]: val };
    setCustomTimes(next);
  };
  const addVibeOption = () => setCustomVibes([...customVibes, { label: '', emoji: '' }]);
  const removeVibeOption = (i: number) => setCustomVibes(customVibes.filter((_, idx) => idx !== i));
  const updateVibeOption = (i: number, field: keyof VibeOption, val: string) => {
    const next = [...customVibes];
    next[i] = { ...next[i], [field]: val };
    setCustomVibes(next);
  };

  // Count active customizations
  const activeCustomizations = [useCustomQuestion, useCustomTimes, useCustomVibes].filter(Boolean).length;

  return (
    <div className="grid gap-5 lg:grid-cols-5">
      {/* Form Card */}
      <motion.div
        className="glass-strong rounded-[24px] p-7 sm:p-8 lg:col-span-3 relative overflow-hidden"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/80 to-transparent" />

        <div className="flex items-center gap-3 mb-7">
          <motion.div
            className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500/10 to-indigo-500/10 flex items-center justify-center"
            initial={{ scale: 0, rotate: -20 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: 0.15, type: 'spring', stiffness: 300, damping: 15 }}
          >
            <span className="text-sm">✉️</span>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2 className="text-base font-bold text-foreground tracking-tight">New Invitation</h2>
            <p className="text-muted text-[12px]">Fill in the details below</p>
          </motion.div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-[11px] font-semibold text-muted uppercase tracking-widest mb-2">Their Name</label>
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g., Sophia" className="input-premium" required />
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-muted uppercase tracking-widest mb-2">
              Message <span className="text-muted/40 normal-case tracking-normal font-normal">(optional)</span>
            </label>
            <textarea value={customMessage} onChange={(e) => setCustomMessage(e.target.value)} placeholder="I've been wanting to ask you this…" rows={3} className="input-premium resize-none" />
          </div>

          <div className="h-px bg-gradient-to-r from-transparent via-foreground/5 to-transparent" />

          {/* ═══ Customize Experience — Premium Toggle ═══ */}
          <motion.button
            type="button"
            onClick={() => setShowAdvanced(!showAdvanced)}
            whileHover={{ scale: 1.005 }}
            whileTap={{ scale: 0.995 }}
            className="w-full flex items-center justify-between gap-3 p-4 rounded-2xl cursor-pointer transition-all duration-300 group"
            style={{
              background: showAdvanced
                ? 'linear-gradient(135deg, rgba(74, 144, 217, 0.06), rgba(99, 102, 241, 0.06))'
                : 'rgba(255, 255, 255, 0.35)',
              border: showAdvanced
                ? '1px solid rgba(74, 144, 217, 0.15)'
                : '1px solid rgba(0, 0, 0, 0.04)',
            }}
          >
            <div className="flex items-center gap-3">
              <motion.div
                className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{
                  background: showAdvanced
                    ? 'linear-gradient(135deg, #4a90d9, #6366f1)'
                    : 'rgba(74, 144, 217, 0.08)',
                }}
                animate={{ rotate: showAdvanced ? 360 : 0 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              >
                <HiOutlineSparkles className={`w-4 h-4 ${showAdvanced ? 'text-white' : 'text-primary'}`} />
              </motion.div>
              <div className="text-left">
                <p className={`text-[13px] font-semibold tracking-tight ${showAdvanced ? 'text-primary' : 'text-foreground/80 group-hover:text-foreground'} transition-colors`}>
                  Customize Experience
                </p>
                <p className="text-[11px] text-muted mt-0.5">
                  {activeCustomizations > 0 ? `${activeCustomizations} customization${activeCustomizations > 1 ? 's' : ''} active` : 'Personalize question, times & vibes'}
                </p>
              </div>
            </div>
            <motion.div
              animate={{ rotate: showAdvanced ? 180 : 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="flex-shrink-0"
            >
              <svg className={`w-4 h-4 ${showAdvanced ? 'text-primary' : 'text-muted'} transition-colors`} fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
              </svg>
            </motion.div>
          </motion.button>

          {/* ═══ Advanced Options Panel ═══ */}
          <AnimatePresence>
            {showAdvanced && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden"
              >
                <div className="space-y-3">
                  {/* ── Custom Question Card ── */}
                  <CustomizationCard
                    icon={<HiOutlineChatBubbleBottomCenterText className="w-4 h-4" />}
                    title="Custom Question"
                    description='Default: "Will you go on a date with me?"'
                    enabled={useCustomQuestion}
                    onToggle={() => setUseCustomQuestion(!useCustomQuestion)}
                    delay={0}
                  >
                    <motion.div
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <input
                        type="text"
                        value={customQuestion}
                        onChange={(e) => setCustomQuestion(e.target.value)}
                        placeholder="e.g., Would you like to grab coffee with me?"
                        className="input-premium text-[13px]"
                      />
                    </motion.div>
                  </CustomizationCard>

                  {/* ── Custom Time Slots Card ── */}
                  <CustomizationCard
                    icon={<HiOutlineClock className="w-4 h-4" />}
                    title="Custom Time Slots"
                    description={`Defaults: ${DEFAULT_TIME_OPTIONS.map((t) => t.label).join(', ')}`}
                    enabled={useCustomTimes}
                    onToggle={handleToggleTimes}
                    delay={0.05}
                  >
                    <motion.div
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="space-y-2.5"
                    >
                      {customTimes.map((t, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.05, duration: 0.3 }}
                          className="flex gap-3 items-start p-3 rounded-xl bg-white/40 border border-white/60"
                        >
                          <input
                            type="text"
                            value={t.emoji}
                            onChange={(e) => updateTimeOption(i, 'emoji', e.target.value)}
                            placeholder="🌅"
                            maxLength={4}
                            style={{ width: '42px', minWidth: '42px', maxWidth: '42px' }}
                            className="input-premium text-center text-lg px-0 py-2.5 flex-shrink-0"
                          />
                          <div className="flex-1 min-w-0 space-y-1.5">
                            <input
                              type="text"
                              value={t.label}
                              onChange={(e) => updateTimeOption(i, 'label', e.target.value)}
                              placeholder="e.g., Morning Brunch"
                              className="input-premium text-[13px] py-2.5"
                            />
                            <input
                              type="text"
                              value={t.description}
                              onChange={(e) => updateTimeOption(i, 'description', e.target.value)}
                              placeholder="Short description…"
                              className="input-premium text-[13px] py-2.5"
                            />
                          </div>
                          {customTimes.length > 1 && (
                            <motion.button
                              type="button"
                              onClick={() => removeTimeOption(i)}
                              whileHover={{ scale: 1.15 }}
                              whileTap={{ scale: 0.9 }}
                              className="p-1.5 rounded-lg text-muted/30 hover:text-red-400 hover:bg-red-50 transition-all cursor-pointer mt-1 flex-shrink-0"
                            >
                              <HiOutlineXMark className="w-3.5 h-3.5" />
                            </motion.button>
                          )}
                        </motion.div>
                      ))}
                      <motion.button
                        type="button"
                        onClick={addTimeOption}
                        whileHover={{ scale: 1.01 }}
                        whileTap={{ scale: 0.98 }}
                        className="flex items-center justify-center gap-1.5 w-full py-2.5 rounded-xl border border-dashed border-primary/15 text-[12px] text-primary hover:text-primary-dark hover:border-primary/25 hover:bg-primary-soft/10 cursor-pointer font-medium transition-all"
                      >
                        <HiOutlinePlus className="w-3.5 h-3.5" /> Add time slot
                      </motion.button>
                    </motion.div>
                  </CustomizationCard>

                  {/* ── Custom Vibe List Card ── */}
                  <CustomizationCard
                    icon={<HiOutlineMusicalNote className="w-4 h-4" />}
                    title="Custom Vibes"
                    description={`Defaults: ${DEFAULT_VIBE_OPTIONS.map((v) => v.label).join(', ')}`}
                    enabled={useCustomVibes}
                    onToggle={handleToggleVibes}
                    delay={0.1}
                  >
                    <motion.div
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="space-y-2.5"
                    >
                      {customVibes.map((v, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.05, duration: 0.3 }}
                          className="flex gap-3 items-center p-3 rounded-xl bg-white/40 border border-white/60"
                        >
                          <input
                            type="text"
                            value={v.emoji}
                            onChange={(e) => updateVibeOption(i, 'emoji', e.target.value)}
                            placeholder="🍣"
                            maxLength={4}
                            style={{ width: '42px', minWidth: '42px', maxWidth: '42px' }}
                            className="input-premium text-center text-lg px-0 py-2.5 flex-shrink-0"
                          />
                          <input
                            type="text"
                            value={v.label}
                            onChange={(e) => updateVibeOption(i, 'label', e.target.value)}
                            placeholder="e.g., Rooftop Cocktails"
                            className="input-premium text-[13px] py-2.5 flex-1 min-w-0"
                          />
                          {customVibes.length > 1 && (
                            <motion.button
                              type="button"
                              onClick={() => removeVibeOption(i)}
                              whileHover={{ scale: 1.15 }}
                              whileTap={{ scale: 0.9 }}
                              className="p-1.5 rounded-lg text-muted/30 hover:text-red-400 hover:bg-red-50 transition-all cursor-pointer flex-shrink-0"
                            >
                              <HiOutlineXMark className="w-3.5 h-3.5" />
                            </motion.button>
                          )}
                        </motion.div>
                      ))}
                      <motion.button
                        type="button"
                        onClick={addVibeOption}
                        whileHover={{ scale: 1.01 }}
                        whileTap={{ scale: 0.98 }}
                        className="flex items-center justify-center gap-1.5 w-full py-2.5 rounded-xl border border-dashed border-primary/15 text-[12px] text-primary hover:text-primary-dark hover:border-primary/25 hover:bg-primary-soft/10 cursor-pointer font-medium transition-all"
                      >
                        <HiOutlinePlus className="w-3.5 h-3.5" /> Add vibe option
                      </motion.button>
                    </motion.div>
                  </CustomizationCard>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence>
            {error && (
              <motion.p initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="text-red-600 text-[13px] bg-red-50/80 rounded-xl py-2.5 px-4 border border-red-100/50">
                {error}
              </motion.p>
            )}
          </AnimatePresence>

          <motion.button
            type="submit"
            disabled={isSubmitting || !name.trim()}
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
            className="btn-primary w-full relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-white/15 via-transparent to-transparent pointer-events-none" />
            <span className="relative z-10 inline-flex items-center gap-2">
              {isSubmitting ? (
                <>
                  <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" className="opacity-15" />
                    <path d="M4 12a8 8 0 018-8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                  Creating…
                </>
              ) : (
                <><HiOutlinePaperAirplane className="w-4 h-4" /> Generate Invitation</>
              )}
            </span>
          </motion.button>
        </form>
      </motion.div>

      {/* Result Card */}
      <motion.div
        className="glass-strong rounded-[24px] p-7 sm:p-8 flex flex-col items-center justify-center lg:col-span-2 relative overflow-hidden"
        initial={{ opacity: 0, y: 16, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent" />

        <AnimatePresence mode="wait">
          {generatedUrl ? (
            <motion.div key="result" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="w-full text-center">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.1 }}
                className="w-12 h-12 rounded-2xl bg-green-50 border border-green-100/50 flex items-center justify-center mx-auto mb-5"
              >
                <HiOutlineCheck className="w-6 h-6 text-green-500" />
              </motion.div>
              <h3 className="text-base font-bold text-foreground mb-1 tracking-tight">Invitation Ready</h3>
              <p className="text-muted text-[12px] mb-5">Share this link with them</p>

              <div className="bg-primary-soft/40 rounded-2xl p-4 border border-primary/8 mb-4">
                <p className="text-[12px] text-primary break-all font-mono leading-relaxed">{generatedUrl}</p>
              </div>

              <motion.button onClick={handleCopy} whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }} className="btn-ghost w-full text-primary border-primary/10 hover:bg-primary-soft/30 hover:border-primary/15">
                {copied ? <><HiOutlineCheck className="w-4 h-4" /> Copied!</> : <><HiOutlineClipboardDocument className="w-4 h-4" /> Copy Link</>}
              </motion.button>
            </motion.div>
          ) : (
            <motion.div key="placeholder" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-center py-10">
              <div className="w-14 h-14 rounded-full bg-primary-soft/30 border border-primary/5 flex items-center justify-center mx-auto mb-4">
                <HiOutlinePaperAirplane className="w-6 h-6 text-primary/30" />
              </div>
              <p className="text-muted/50 text-[13px] leading-relaxed">
                Your invitation link<br />will appear here
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

/* ─── Customization Card Component ─── */

function CustomizationCard({
  icon,
  title,
  description,
  enabled,
  onToggle,
  delay = 0,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  enabled: boolean;
  onToggle: () => void;
  delay?: number;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="rounded-2xl overflow-hidden transition-all duration-300"
      style={{
        background: enabled
          ? 'rgba(74, 144, 217, 0.04)'
          : 'rgba(255, 255, 255, 0.3)',
        border: enabled
          ? '1px solid rgba(74, 144, 217, 0.12)'
          : '1px solid rgba(0, 0, 0, 0.03)',
      }}
    >
      {/* Header — clickable toggle */}
      <button
        type="button"
        onClick={onToggle}
        className="w-full flex items-center gap-3 p-4 cursor-pointer group"
      >
        <div
          className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
            enabled
              ? 'bg-gradient-to-br from-blue-500 to-indigo-500 text-white shadow-sm shadow-blue-500/20'
              : 'bg-foreground/4 text-muted group-hover:bg-foreground/6'
          }`}
        >
          {icon}
        </div>
        <div className="flex-1 text-left min-w-0">
          <p className={`text-[13px] font-semibold tracking-tight transition-colors ${enabled ? 'text-foreground' : 'text-foreground/70 group-hover:text-foreground'}`}>
            {title}
          </p>
          <p className="text-[11px] text-muted/60 truncate mt-0.5">{description}</p>
        </div>
        {/* Toggle pill */}
        <div className={`w-10 h-[22px] rounded-full relative flex-shrink-0 transition-colors duration-300 ${enabled ? 'bg-primary' : 'bg-foreground/10'}`}>
          <motion.div
            className="absolute top-[2px] w-[18px] h-[18px] rounded-full bg-white"
            animate={{ left: enabled ? '20px' : '2px' }}
            transition={{ type: 'spring', stiffness: 500, damping: 30 }}
            style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}
          />
        </div>
      </button>

      {/* Expandable content */}
      <AnimatePresence>
        {enabled && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-4">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
