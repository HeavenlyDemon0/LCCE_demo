import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, X, FileText, Link, Search, AlertTriangle, TrendingDown } from 'lucide-react';

interface CaseStateUpdatedBannerProps {
  onDismiss: () => void;
}

function Counter({ from, to, duration = 1200 }: { from: number; to: number; duration?: number }) {
  const [current, setCurrent] = useState(from);

  useEffect(() => {
    const start = performance.now();
    const diff = to - from;

    const step = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // ease-out
      const eased = 1 - Math.pow(1 - progress, 3);
      setCurrent(Math.round(from + diff * eased));
      if (progress < 1) requestAnimationFrame(step);
    };

    requestAnimationFrame(step);
  }, [from, to, duration]);

  return <span>{current}</span>;
}

export const CaseStateUpdatedBanner: React.FC<CaseStateUpdatedBannerProps> = ({ onDismiss }) => {
  // auto-dismiss after 20 seconds
  useEffect(() => {
    const t = setTimeout(onDismiss, 20000);
    return () => clearTimeout(t);
  }, [onDismiss]);

  const stats = [
    { icon: FileText, label: 'New Document', value: '+1', sub: 'Bank Statement ingested', color: 'text-blue-300', bg: 'bg-blue-500/10 border-blue-500/30' },
    { icon: Search, label: 'New Entity', value: '+1', sub: 'Observed Credits ₹8.7L', color: 'text-violet-300', bg: 'bg-violet-500/10 border-violet-500/30' },
    { icon: Link, label: 'New Relationships', value: '+5', sub: '3 created, 2 re-evaluated', color: 'text-emerald-300', bg: 'bg-emerald-500/10 border-emerald-500/30' },
    { icon: AlertTriangle, label: 'New Finding', value: '+1', sub: 'Financial Coherence Review', color: 'text-rose-300', bg: 'bg-rose-500/10 border-rose-500/30' },
  ];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: -20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -16, scale: 0.97 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="relative bg-gradient-to-r from-[#0f1f3a] via-[#111d36] to-[#0f1f3a] border border-blue-500/40 rounded-2xl p-5 shadow-2xl shadow-blue-950/40 overflow-hidden"
      >
        {/* Animated glow line */}
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-blue-400 to-transparent" />

        {/* Dismiss */}
        <button
          onClick={onDismiss}
          className="absolute top-3 right-3 p-1 rounded-lg text-gray-500 hover:text-gray-300 hover:bg-white/5 transition-colors"
          aria-label="Dismiss banner"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header */}
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-9 h-9 rounded-xl bg-blue-500/20 border border-blue-400/40 flex items-center justify-center">
            <Zap className="w-5 h-5 text-blue-400" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-xs font-bold uppercase tracking-widest text-blue-400">LCCE — Case State Updated</span>
              <span className="flex h-1.5 w-1.5 rounded-full bg-blue-400 animate-ping" />
            </div>
            <p className="text-base font-black text-gray-100 mt-0.5">
              New evidence changed the case. The living picture has been updated.
            </p>
          </div>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-4 gap-3 mb-4">
          {stats.map((s) => (
            <div key={s.label} className={`flex items-start space-x-2.5 p-3 rounded-xl border ${s.bg}`}>
              <s.icon className={`w-4 h-4 mt-0.5 shrink-0 ${s.color}`} />
              <div>
                <p className={`text-lg font-black font-mono leading-none ${s.color}`}>{s.value}</p>
                <p className="text-[10px] font-bold text-gray-300 mt-0.5">{s.label}</p>
                <p className="text-[10px] text-gray-500 mt-0.5">{s.sub}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Coherence change */}
        <div className="flex items-center space-x-4 bg-[#090d16] border border-[#1f293d] rounded-xl p-4">
          <TrendingDown className="w-5 h-5 text-rose-400 shrink-0" />
          <div className="flex-1">
            <p className="text-[10px] text-gray-400 uppercase font-semibold mb-1.5">Case Coherence Change</p>
            <div className="flex items-center space-x-3">
              <span className="text-2xl font-black font-mono text-emerald-400">91</span>
              <div className="flex items-center space-x-1.5 text-gray-500">
                <span className="text-lg">→</span>
              </div>
              <motion.span
                initial={{ scale: 1.4, color: '#f43f5e' }}
                animate={{ scale: 1, color: '#f43f5e' }}
                transition={{ delay: 0.8, duration: 0.4 }}
                className="text-2xl font-black font-mono"
              >
                <Counter from={91} to={72} duration={1400} />
              </motion.span>
              <span className="text-xs text-gray-400">/ 100</span>
              <span className="text-xs font-bold px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 border border-rose-500/40 animate-pulse ml-2">
                REVIEW REQUIRED
              </span>
            </div>
            <p className="text-xs text-gray-400 mt-2 leading-relaxed">
              Financial coherence decreased from 92 → 61. Observed bank activity (₹8.7L) is not fully explained by the declared income profile (₹4.2L). <span className="text-amber-300 font-medium">Officer review required.</span>
            </p>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
