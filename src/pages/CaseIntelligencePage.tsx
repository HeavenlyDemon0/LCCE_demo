import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, Plus } from 'lucide-react';
import { useCaseContext } from '../context/CaseContext';
import { LivingCasePicture } from '../components/graph/LivingCasePicture';
import { EvidenceDrawer } from '../components/graph/EvidenceDrawer';
import { FindingCard } from '../components/intelligence/FindingCard';
import { FindingDetail } from '../components/intelligence/FindingDetail';
import { CompletenessPanel } from '../components/intelligence/CompletenessPanel';
import { CaseStateUpdatedBanner } from '../components/intelligence/CaseStateUpdatedBanner';
import { EvidenceImpactPanel } from '../components/intelligence/EvidenceImpactPanel';
import { ReviewHypotheses } from '../components/intelligence/ReviewHypotheses';
import { NextEvidenceRecommendation } from '../components/intelligence/NextEvidenceRecommendation';
import { EvidenceChain } from '../components/intelligence/EvidenceChain';
import type { Finding } from '../types';

export const CaseIntelligencePage: React.FC = () => {
  const {
    currentCase,
    showCaseStateUpdated,
    hideCaseStateUpdated,
    bankStatementAdded,
    setIsAddDocModalOpen,
  } = useCaseContext();
  const [selectedFinding, setSelectedFinding] = useState<Finding | null>(null);

  const activeFinding = selectedFinding || currentCase.findings[0] || null;

  // Coherence color
  const coherenceColor =
    currentCase.coherenceScore >= 85
      ? 'text-emerald-400'
      : currentCase.coherenceScore >= 70
      ? 'text-amber-400'
      : 'text-rose-400';

  return (
    <div className="p-6 space-y-5 max-w-7xl mx-auto pb-28">

      {/* ── 1. CASE HEADER ─────────────────────────────────────────────────── */}
      <div className="bg-[#111726] border border-[#1f293d] rounded-2xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-xl">
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-mono font-bold text-blue-400 bg-blue-500/10 px-2.5 py-1 rounded border border-blue-500/30">
              {currentCase.id}
            </span>
            <h1 className="text-xl font-black text-gray-100">{currentCase.applicantName}</h1>
            <span className="text-xs text-gray-400">—</span>
            <span className="text-xs font-medium text-gray-300">{currentCase.requestType}</span>
          </div>
          <p className="text-xs text-gray-500 mt-1.5">
            Scheme: <span className="text-gray-300 font-semibold">{currentCase.schemeName}</span>
            {' • '}Applied {currentCase.appliedDate}
            {' • '}
            <span className="text-gray-400">
              {currentCase.documents.length} document{currentCase.documents.length !== 1 ? 's' : ''} ingested
            </span>
          </p>
        </div>

        <div className="flex items-stretch space-x-3 shrink-0">
          {/* Coherence score */}
          <div className="bg-[#090d16] border border-[#1f293d] px-5 py-3 rounded-xl text-center">
            <span className="text-[10px] text-gray-400 uppercase font-semibold block">Coherence</span>
            <motion.span
              key={currentCase.coherenceScore}
              initial={{ scale: 1.35 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5 }}
              className={`text-3xl font-black font-mono block leading-none mt-1 ${coherenceColor}`}
            >
              {currentCase.coherenceScore}
              <span className="text-xs text-gray-500 font-sans font-normal"> / 100</span>
            </motion.span>
          </div>

          {/* Status badge */}
          <div className="bg-[#090d16] border border-[#1f293d] px-5 py-3 rounded-xl flex flex-col items-center justify-center">
            <span className="text-[10px] text-gray-400 uppercase font-semibold block">Status</span>
            <span
              className={`text-xs font-bold px-3 py-1 rounded-lg border uppercase inline-block mt-1.5 ${
                currentCase.status === 'VERIFIED'
                  ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                  : currentCase.status === 'REVIEW REQUIRED'
                  ? 'bg-rose-500/20 text-rose-300 border-rose-500/40 animate-pulse'
                  : 'bg-amber-500/20 text-amber-300 border-amber-500/40'
              }`}
            >
              {currentCase.status}
            </span>
          </div>

          {/* Add Evidence CTA */}
          <button
            onClick={() => setIsAddDocModalOpen(true)}
            className="flex items-center space-x-2 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm shadow-lg shadow-blue-900/40 transition-all active:scale-95"
          >
            <Plus className="w-4 h-4" />
            <span>Add Evidence</span>
          </button>
        </div>
      </div>

      {/* ── 2. CASE STATE UPDATED BANNER (post bank statement) ─────────────── */}
      <AnimatePresence>
        {showCaseStateUpdated && (
          <CaseStateUpdatedBanner onDismiss={hideCaseStateUpdated} />
        )}
      </AnimatePresence>

      {/* ── 3. COHERENCE BREAKDOWN METRICS ─────────────────────────────────── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          {
            label: 'Identity Consistency',
            value: currentCase.coherenceBreakdown.identity,
            suffix: '%',
            status: 'VERIFIED',
            statusStyle: 'text-emerald-400 bg-emerald-500/10',
            valueStyle: 'text-gray-100'
          },
          {
            label: 'Financial Consistency',
            value: currentCase.coherenceBreakdown.financial,
            suffix: '%',
            status: currentCase.coherenceBreakdown.financial < 80 ? 'REVIEW REQUIRED' : 'CONSISTENT',
            statusStyle: currentCase.coherenceBreakdown.financial < 80
              ? 'text-rose-400 bg-rose-500/10 animate-pulse'
              : 'text-emerald-400 bg-emerald-500/10',
            valueStyle: currentCase.coherenceBreakdown.financial < 80 ? 'text-rose-400' : 'text-emerald-400'
          },
          {
            label: 'Evidence Relationships',
            value: currentCase.edges.length,
            suffix: ' links',
            status: `${currentCase.coherenceBreakdown.relationships}%`,
            statusStyle: 'text-blue-400 bg-blue-500/10',
            valueStyle: 'text-blue-400'
          },
          {
            label: 'Document Completeness',
            value: currentCase.coherenceBreakdown.completeness,
            suffix: '%',
            status: `${currentCase.documents.length} docs`,
            statusStyle: 'text-gray-400 bg-gray-700/30',
            valueStyle: 'text-emerald-400'
          }
        ].map((metric) => (
          <div key={metric.label} className="bg-[#111726] border border-[#1f293d] p-4 rounded-xl">
            <span className="text-[10px] text-gray-400 uppercase font-semibold block">{metric.label}</span>
            <div className="flex items-end justify-between mt-2">
              <motion.span
                key={metric.value}
                initial={{ scale: 1.2 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.4 }}
                className={`text-xl font-bold font-mono ${metric.valueStyle}`}
              >
                {metric.value}{metric.suffix}
              </motion.span>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${metric.statusStyle}`}>
                {metric.status}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* ── 4. LIVING CASE PICTURE ──────────────────────────────────────────── */}
      <LivingCasePicture />

      {/* ── 5. EVIDENCE IMPACT (appears after bank statement) ───────────────── */}
      <AnimatePresence>
        {bankStatementAdded && activeFinding?.evidenceImpact && (
          <EvidenceImpactPanel impact={activeFinding.evidenceImpact} />
        )}
      </AnimatePresence>

      {/* ── 6. FINDINGS + EXPLAINABILITY ────────────────────────────────────── */}
      <AnimatePresence>
        {currentCase.findings.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="space-y-4"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-gray-100 uppercase tracking-wider flex items-center space-x-2">
                <AlertTriangle className="w-4 h-4 text-rose-400" />
                <span>
                  Active Findings Requiring Officer Review ({currentCase.findings.length})
                </span>
              </h2>
              <span className="text-xs text-rose-400 font-mono bg-rose-500/10 px-2.5 py-1 rounded border border-rose-500/30">
                UNEXPLAINED VARIANCE DETECTED
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              {/* Finding Cards List */}
              <div className="lg:col-span-4 space-y-3">
                {currentCase.findings.map((finding: Finding) => (
                  <FindingCard
                    key={finding.id}
                    finding={finding}
                    onSelect={() => setSelectedFinding(finding)}
                  />
                ))}
              </div>

              {/* Detailed Explainability Panel */}
              <div className="lg:col-span-8">
                {activeFinding && <FindingDetail finding={activeFinding} />}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── 7. REVIEW HYPOTHESES (appears after bank statement) ─────────────── */}
      <AnimatePresence>
        {bankStatementAdded && activeFinding?.hypotheses && activeFinding.hypotheses.length > 0 && (
          <ReviewHypotheses hypotheses={activeFinding.hypotheses} />
        )}
      </AnimatePresence>

      {/* ── 8. NEXT EVIDENCE RECOMMENDATION ────────────────────────────────── */}
      <AnimatePresence>
        {bankStatementAdded && activeFinding?.nextEvidence && activeFinding.nextEvidence.length > 0 && (
          <NextEvidenceRecommendation items={activeFinding.nextEvidence} />
        )}
      </AnimatePresence>

      {/* ── 9. EVIDENCE CHAIN ───────────────────────────────────────────────── */}
      <AnimatePresence>
        {bankStatementAdded && activeFinding?.evidenceChain && activeFinding.evidenceChain.length > 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <EvidenceChain chain={activeFinding.evidenceChain} />

            {/* Case pattern context (companion card) */}
            <div className="bg-[#111726] border border-[#1f293d] rounded-2xl p-6 shadow-xl space-y-4">
              <div className="pb-4 border-b border-[#1e293b]">
                <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">Case Pattern Context</span>
                <h3 className="text-base font-bold text-gray-100 mt-0.5">Comparable Cases</h3>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: 'Comparable Cases Analyzed', value: '1,284', style: 'text-blue-400' },
                  { label: 'Pattern Confidence', value: '87%', style: 'text-emerald-400' },
                  { label: 'Cases with Bank Statement', value: '78%', style: 'text-gray-200' },
                  { label: 'Cases with Similar Variance', value: '14%', style: 'text-amber-400' },
                ].map((stat) => (
                  <div key={stat.label} className="bg-[#090d16] border border-[#1f293d] rounded-xl p-3">
                    <p className="text-[10px] text-gray-500 uppercase font-semibold">{stat.label}</p>
                    <p className={`text-xl font-black font-mono mt-1 ${stat.style}`}>{stat.value}</p>
                  </div>
                ))}
              </div>

              <div className="bg-[#090d16] border border-[#1f293d] rounded-xl p-3 space-y-2">
                <p className="text-[10px] text-gray-400 uppercase font-semibold">Common Evidence Pattern</p>
                <div className="flex flex-wrap gap-1.5">
                  {['Application', 'Identity Proof', 'Income Certificate', 'Bank Statement'].map((item) => (
                    <span
                      key={item}
                      className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-blue-500/10 text-blue-300 border border-blue-500/20"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <p className="text-[10px] text-gray-500 italic leading-relaxed">
                Statistical patterns are used for context only. They do not constitute requirements or imply obligation. All decisions remain with the authorized reviewing officer.
              </p>
            </div>
          </div>
        )}
      </AnimatePresence>

      {/* ── 10. EVIDENCE COMPLETENESS ───────────────────────────────────────── */}
      <CompletenessPanel />

      {/* Evidence Drawer (slide-out) */}
      <EvidenceDrawer />
    </div>
  );
};
