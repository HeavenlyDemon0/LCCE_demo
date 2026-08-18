import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HelpCircle, ChevronDown, ChevronUp, CheckCircle2, XCircle, AlertCircle, ShieldQuestion } from 'lucide-react';
import type { Hypothesis } from '../../types';

interface ReviewHypothesesProps {
  hypotheses: Hypothesis[];
}

const CONFIDENCE_STYLE: Record<string, string> = {
  HIGH: 'text-rose-300 bg-rose-500/10 border-rose-500/30',
  MEDIUM: 'text-amber-300 bg-amber-500/10 border-amber-500/30',
  LOW: 'text-gray-400 bg-gray-700/30 border-gray-600/40',
};

const STATUS_STYLE: Record<string, { style: string; label: string }> = {
  REQUIRES_VERIFICATION: {
    style: 'text-amber-300 bg-amber-500/10 border-amber-500/30',
    label: 'Requires Verification',
  },
  PLAUSIBLE: {
    style: 'text-blue-300 bg-blue-500/10 border-blue-500/30',
    label: 'Plausible',
  },
  UNLIKELY: {
    style: 'text-gray-400 bg-gray-700/20 border-gray-600/30',
    label: 'Unlikely',
  },
};

function HypothesisCard({ hyp, index, isOpen, onToggle }: {
  hyp: Hypothesis;
  index: number;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const statusInfo = STATUS_STYLE[hyp.status];
  return (
    <div className={`border rounded-xl overflow-hidden transition-all duration-200 ${
      isOpen ? 'border-blue-500/40 bg-[#0e1929]' : 'border-[#1f293d] bg-[#090d16] hover:border-gray-600'
    }`}>
      {/* Header — always visible */}
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between p-4 text-left"
      >
        <div className="flex items-center space-x-3">
          <div className="w-7 h-7 rounded-lg bg-blue-500/10 border border-blue-500/30 flex items-center justify-center shrink-0">
            <span className="text-[10px] font-black text-blue-400">{String.fromCharCode(65 + index)}</span>
          </div>
          <div>
            <p className="text-sm font-bold text-gray-100">{hyp.label}</p>
            <div className="flex items-center space-x-2 mt-0.5">
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${CONFIDENCE_STYLE[hyp.confidence]}`}>
                {hyp.confidence} CONFIDENCE
              </span>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${statusInfo.style}`}>
                {statusInfo.label}
              </span>
            </div>
          </div>
        </div>
        {isOpen ? (
          <ChevronUp className="w-4 h-4 text-gray-400 shrink-0" />
        ) : (
          <ChevronDown className="w-4 h-4 text-gray-400 shrink-0" />
        )}
      </button>

      {/* Expanded body */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-4 space-y-3 border-t border-[#1e293b] pt-3">
              <p className="text-xs text-gray-300 leading-relaxed">{hyp.description}</p>

              {/* Supporting evidence */}
              {hyp.supportingEvidence.length > 0 && (
                <div>
                  <p className="text-[10px] text-emerald-400 font-bold uppercase mb-1.5">Supporting Evidence</p>
                  {hyp.supportingEvidence.map((e, i) => (
                    <div key={i} className="flex items-start space-x-2 text-xs text-gray-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 mt-0.5 shrink-0" />
                      <span>{e}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Conflicting evidence */}
              {hyp.conflictingEvidence.length > 0 && (
                <div>
                  <p className="text-[10px] text-rose-400 font-bold uppercase mb-1.5">Conflicting Evidence</p>
                  {hyp.conflictingEvidence.map((e, i) => (
                    <div key={i} className="flex items-start space-x-2 text-xs text-gray-300">
                      <XCircle className="w-3.5 h-3.5 text-rose-400 mt-0.5 shrink-0" />
                      <span>{e}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Evidence needed */}
              {hyp.requiredToVerify && (
                <div className="bg-amber-950/20 border border-amber-500/25 rounded-lg p-3">
                  <p className="text-[10px] font-bold text-amber-400 uppercase mb-1">Evidence Needed to Verify</p>
                  <p className="text-xs text-amber-200">{hyp.requiredToVerify}</p>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export const ReviewHypotheses: React.FC<ReviewHypothesesProps> = ({ hypotheses }) => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.1 }}
      className="bg-[#111726] border border-[#1f293d] rounded-2xl p-6 space-y-4 shadow-xl"
    >
      {/* Header */}
      <div className="flex items-start justify-between pb-4 border-b border-[#1e293b]">
        <div className="flex items-center space-x-3">
          <div className="w-9 h-9 rounded-xl bg-violet-500/10 border border-violet-500/30 flex items-center justify-center">
            <ShieldQuestion className="w-5 h-5 text-violet-400" />
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-violet-400">LCCE — Possible Explanations</span>
            <h3 className="text-base font-bold text-gray-100">What could explain this finding?</h3>
          </div>
        </div>
        <span className="text-xs font-mono text-gray-500 shrink-0">{hypotheses.length} hypotheses</span>
      </div>

      {/* Disclaimer */}
      <div className="flex items-start space-x-2.5 bg-blue-950/20 border border-blue-500/20 rounded-xl p-3">
        <AlertCircle className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
        <p className="text-xs text-blue-200 leading-relaxed">
          <span className="font-bold">These are review hypotheses, not automated conclusions.</span>{' '}
          LCCE presents possible explanations to guide officer investigation. The final determination rests entirely with the reviewing officer.
        </p>
      </div>

      {/* Hypothesis cards */}
      <div className="space-y-3">
        {hypotheses.map((hyp, i) => (
          <HypothesisCard
            key={hyp.id}
            hyp={hyp}
            index={i}
            isOpen={openIdx === i}
            onToggle={() => setOpenIdx(openIdx === i ? null : i)}
          />
        ))}
      </div>

      {/* Tip */}
      <div className="flex items-center space-x-2 pt-2">
        <HelpCircle className="w-3.5 h-3.5 text-gray-600" />
        <p className="text-[10px] text-gray-500">
          Click a hypothesis to expand supporting and conflicting evidence, and the evidence required to verify it.
        </p>
      </div>
    </motion.div>
  );
};
