import React from 'react';
import { motion } from 'framer-motion';
import { TrendingDown, ArrowRight, GitMerge } from 'lucide-react';
import type { EvidenceImpactData } from '../../types';

interface EvidenceImpactPanelProps {
  impact: EvidenceImpactData;
}

function ScoreBox({
  label,
  before,
  after,
  isFinancial = false,
}: {
  label: string;
  before: number;
  after: number;
  isFinancial?: boolean;
}) {
  const dropped = after < before;
  return (
    <div className="bg-[#090d16] border border-[#1f293d] rounded-xl p-4 space-y-2">
      <span className="text-[10px] text-gray-400 uppercase font-semibold block">{label}</span>
      <div className="flex items-center space-x-3">
        <span className="text-xl font-bold font-mono text-gray-400 line-through decoration-rose-500">{before}</span>
        <ArrowRight className="w-4 h-4 text-gray-600" />
        <motion.span
          initial={{ scale: 1.4 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5 }}
          className={`text-2xl font-black font-mono ${dropped ? 'text-rose-400' : 'text-emerald-400'}`}
        >
          {after}
        </motion.span>
        {dropped && (
          <span className="flex items-center space-x-1 text-rose-400 text-xs font-bold bg-rose-500/10 px-2 py-0.5 rounded border border-rose-500/30">
            <TrendingDown className="w-3 h-3" />
            <span>−{before - after}{isFinancial ? ' pts' : ''}</span>
          </span>
        )}
      </div>
    </div>
  );
}

const CHANGE_COLOR: Record<string, string> = {
  CREATED: 'text-blue-300 bg-blue-500/10 border-blue-500/30',
  UPDATED: 'text-amber-300 bg-amber-500/10 border-amber-500/30',
  DEGRADED: 'text-rose-300 bg-rose-500/10 border-rose-500/30',
};
const CHANGE_LABEL: Record<string, string> = {
  CREATED: 'NEW',
  UPDATED: 'UPDATED',
  DEGRADED: 'DEGRADED',
};

export const EvidenceImpactPanel: React.FC<EvidenceImpactPanelProps> = ({ impact }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className="bg-[#111726] border border-[#1f293d] rounded-2xl p-6 space-y-5 shadow-xl"
    >
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-[#1e293b]">
        <div className="flex items-center space-x-3">
          <div className="w-9 h-9 rounded-xl bg-rose-500/10 border border-rose-500/30 flex items-center justify-center">
            <TrendingDown className="w-5 h-5 text-rose-400" />
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-rose-400">LCCE — Evidence Impact Analysis</span>
            <h3 className="text-base font-bold text-gray-100">How did this document change the case?</h3>
          </div>
        </div>
        <span className="text-xs font-mono text-gray-500 bg-[#090d16] px-3 py-1.5 rounded-lg border border-[#1f293d]">
          Bank Statement — 14 Aug 2026
        </span>
      </div>

      {/* Before / After scores */}
      <div>
        <p className="text-[10px] text-gray-400 uppercase font-semibold mb-3">Before → After: Score Changes</p>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <ScoreBox label="Case Coherence" before={impact.beforeCoherence} after={impact.afterCoherence} />
          <ScoreBox label="Financial Consistency" before={impact.beforeFinancial} after={impact.afterFinancial} isFinancial />
          <ScoreBox label="Open Findings" before={impact.beforeFindings} after={impact.afterFindings} />
          <ScoreBox label="Evidence Relationships" before={impact.beforeRelationships} after={impact.afterRelationships} />
        </div>
      </div>

      {/* Affected relationships */}
      <div>
        <p className="text-[10px] text-gray-400 uppercase font-semibold mb-3 flex items-center space-x-2">
          <GitMerge className="w-3.5 h-3.5" />
          <span>Relationships Affected by New Evidence</span>
        </p>
        <div className="space-y-2">
          {impact.affectedRelationships.map((rel, i) => (
            <div
              key={i}
              className="flex items-center justify-between bg-[#090d16] border border-[#1f293d] rounded-xl px-4 py-2.5"
            >
              <div className="flex items-center space-x-3 text-xs font-mono">
                <span className="text-gray-300 font-semibold">{rel.source}</span>
                <ArrowRight className="w-3 h-3 text-gray-600" />
                <span className="text-gray-300 font-semibold">{rel.target}</span>
              </div>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${CHANGE_COLOR[rel.changeType]}`}>
                {CHANGE_LABEL[rel.changeType]}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Impact summary */}
      <div className="bg-rose-950/20 border border-rose-500/30 rounded-xl p-4">
        <p className="text-[10px] font-bold text-rose-400 uppercase mb-2">Impact Summary</p>
        <p className="text-xs text-rose-100 leading-relaxed">{impact.impactSummary}</p>
      </div>
    </motion.div>
  );
};
