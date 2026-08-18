import React from 'react';
import { motion } from 'framer-motion';
import { Lightbulb, ArrowRight, CheckCircle2 } from 'lucide-react';
import type { NextEvidenceItem } from '../../types';

interface NextEvidenceRecommendationProps {
  items: NextEvidenceItem[];
}

const REDUCTION_STYLE: Record<string, string> = {
  HIGH: 'text-emerald-300 bg-emerald-500/10 border-emerald-500/30',
  MEDIUM: 'text-amber-300 bg-amber-500/10 border-amber-500/30',
  LOW: 'text-gray-400 bg-gray-700/20 border-gray-600/30',
};

const UNCERTAINTY_STYLE: Record<string, string> = {
  HIGH: 'text-rose-400',
  MEDIUM: 'text-amber-400',
  LOW: 'text-emerald-400',
};

export const NextEvidenceRecommendation: React.FC<NextEvidenceRecommendationProps> = ({ items }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.15 }}
      className="bg-[#111726] border border-[#1f293d] rounded-2xl p-6 space-y-5 shadow-xl"
    >
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-[#1e293b]">
        <div className="flex items-center space-x-3">
          <div className="w-9 h-9 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center">
            <Lightbulb className="w-5 h-5 text-amber-400" />
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400">LCCE — Next Evidence Recommendation</span>
            <h3 className="text-base font-bold text-gray-100">What evidence would resolve this?</h3>
          </div>
        </div>
      </div>

      {/* Recommendation cards */}
      <div className="space-y-4">
        {items.map((item, i) => (
          <div
            key={item.id}
            className="bg-[#090d16] border border-[#1f293d] rounded-xl p-4 space-y-3 hover:border-amber-500/30 transition-colors"
          >
            {/* Title */}
            <div className="flex items-start space-x-2">
              <div className="w-5 h-5 rounded-full bg-amber-500/20 border border-amber-500/40 flex items-center justify-center shrink-0 mt-0.5">
                <span className="text-[9px] font-black text-amber-400">{i + 1}</span>
              </div>
              <div>
                <p className="text-sm font-bold text-gray-100">{item.evidenceType}</p>
                <p className="text-xs text-gray-400 mt-1 leading-relaxed">{item.reason}</p>
              </div>
            </div>

            {/* Expected resolution grid */}
            <div className="grid grid-cols-3 gap-2 pt-2 border-t border-[#1e293b]">
              <div className="text-center">
                <p className="text-[9px] text-gray-500 uppercase font-semibold mb-1">Could Confirm</p>
                <p className="text-[11px] text-gray-200 font-medium leading-tight">{item.couldConfirm}</p>
              </div>
              <div className="text-center border-x border-[#1e293b]">
                <p className="text-[9px] text-gray-500 uppercase font-semibold mb-1">Uncertainty Reduction</p>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${REDUCTION_STYLE[item.uncertaintyReduction]}`}>
                  {item.uncertaintyReduction}
                </span>
              </div>
              <div className="text-center">
                <p className="text-[9px] text-gray-500 uppercase font-semibold mb-1">Current Uncertainty</p>
                <span className={`text-sm font-black font-mono ${UNCERTAINTY_STYLE[item.currentUncertainty]}`}>
                  {item.currentUncertainty}
                </span>
              </div>
            </div>

            {/* Verification path indicator */}
            <div className="flex items-center space-x-2 text-[10px] text-gray-500">
              <CheckCircle2 className="w-3 h-3 text-emerald-500" />
              <span>Requesting this evidence addresses Hypothesis A and Hypothesis B simultaneously</span>
            </div>
          </div>
        ))}
      </div>

      {/* How to request */}
      <div className="flex items-center space-x-3 bg-amber-950/10 border border-amber-500/20 rounded-xl p-4">
        <ArrowRight className="w-4 h-4 text-amber-400 shrink-0" />
        <p className="text-xs text-amber-200">
          Use the <span className="font-bold">"Request Supporting Evidence"</span> officer action below to formally request this evidence from the applicant. The request will be logged in the audit trail.
        </p>
      </div>
    </motion.div>
  );
};
