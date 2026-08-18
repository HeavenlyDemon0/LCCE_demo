import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle } from 'lucide-react';
import { useCaseContext } from '../context/CaseContext';
import { LivingCasePicture } from '../components/graph/LivingCasePicture';
import { EvidenceDrawer } from '../components/graph/EvidenceDrawer';
import { FindingCard } from '../components/intelligence/FindingCard';
import { FindingDetail } from '../components/intelligence/FindingDetail';
import { CompletenessPanel } from '../components/intelligence/CompletenessPanel';
import type { Finding } from '../types';

export const CaseIntelligencePage: React.FC = () => {
  const { currentCase } = useCaseContext();
  const [selectedFinding, setSelectedFinding] = useState<Finding | null>(null);

  const activeFindings = selectedFinding || currentCase.findings[0] || null;

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto pb-24">
      {/* Header Banner */}
      <div className="bg-[#111726] border border-[#1f293d] rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-xl">
        <div>
          <div className="flex items-center space-x-2.5">
            <span className="text-xs font-mono font-bold text-blue-400 bg-blue-500/10 px-2.5 py-1 rounded border border-blue-500/30">
              {currentCase.id}
            </span>
            <span className="text-xs text-gray-400">•</span>
            <h1 className="text-xl font-black text-gray-100">{currentCase.applicantName}</h1>
            <span className="text-xs text-gray-400">•</span>
            <span className="text-xs font-medium text-gray-300">{currentCase.requestType}</span>
          </div>
          <p className="text-xs text-gray-400 mt-1.5">
            Scheme: <span className="text-gray-200 font-semibold">{currentCase.schemeName}</span> • Applied {currentCase.appliedDate}
          </p>
        </div>

        {/* Dynamic Case Coherence Score Badge */}
        <div className="flex items-center space-x-4 bg-[#090d16] border border-[#1f293d] p-3 rounded-xl shrink-0">
          <div className="text-center px-2">
            <span className="text-[10px] text-gray-400 uppercase font-semibold block">Case Coherence</span>
            <motion.span
              key={currentCase.coherenceScore}
              initial={{ scale: 1.3, color: '#3b82f6' }}
              animate={{ scale: 1, color: currentCase.coherenceScore < 80 ? '#f43f5e' : '#10b981' }}
              transition={{ duration: 0.5 }}
              className="text-3xl font-black font-mono block leading-none mt-1"
            >
              {currentCase.coherenceScore} <span className="text-xs text-gray-400 font-sans font-normal">/ 100</span>
            </motion.span>
          </div>

          <div className="h-8 w-px bg-gray-800" />

          <div className="text-left">
            <span className="text-[10px] text-gray-400 uppercase font-semibold block">Case Status</span>
            <span
              className={`text-xs font-bold px-2.5 py-0.5 rounded border uppercase inline-block mt-1 ${
                currentCase.status === 'VERIFIED'
                  ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                  : 'bg-rose-500/20 text-rose-300 border-rose-500/40 animate-pulse'
              }`}
            >
              {currentCase.status}
            </span>
          </div>
        </div>
      </div>

      {/* Breakdown Metrics Grid */}
      <div className="grid grid-cols-4 gap-4">
        <div className="bg-[#111726] border border-[#1f293d] p-4 rounded-xl space-y-1">
          <span className="text-[10px] text-gray-400 uppercase font-semibold">Identity Consistency</span>
          <div className="flex items-center justify-between">
            <span className="text-lg font-bold text-gray-100 font-mono">
              {currentCase.coherenceBreakdown.identity}%
            </span>
            <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-1.5 py-0.2 rounded">
              VERIFIED
            </span>
          </div>
        </div>

        <div className="bg-[#111726] border border-[#1f293d] p-4 rounded-xl space-y-1">
          <span className="text-[10px] text-gray-400 uppercase font-semibold">Financial Consistency</span>
          <div className="flex items-center justify-between">
            <span className={`text-lg font-bold font-mono ${currentCase.coherenceBreakdown.financial < 80 ? 'text-rose-400' : 'text-emerald-400'}`}>
              {currentCase.coherenceBreakdown.financial}%
            </span>
            {currentCase.coherenceBreakdown.financial < 80 ? (
              <span className="text-[10px] font-bold text-rose-400 bg-rose-500/10 px-1.5 py-0.2 rounded animate-pulse">
                REVIEW REQUIRED
              </span>
            ) : (
              <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-1.5 py-0.2 rounded">
                CONSISTENT
              </span>
            )}
          </div>
        </div>

        <div className="bg-[#111726] border border-[#1f293d] p-4 rounded-xl space-y-1">
          <span className="text-[10px] text-gray-400 uppercase font-semibold">Evidence Relationships</span>
          <div className="flex items-center justify-between">
            <span className="text-lg font-bold text-blue-400 font-mono">
              {currentCase.coherenceBreakdown.relationships}%
            </span>
            <span className="text-[10px] text-blue-400 font-mono">
              {currentCase.edges.length} Links
            </span>
          </div>
        </div>

        <div className="bg-[#111726] border border-[#1f293d] p-4 rounded-xl space-y-1">
          <span className="text-[10px] text-gray-400 uppercase font-semibold">Document Completeness</span>
          <div className="flex items-center justify-between">
            <span className="text-lg font-bold text-emerald-400 font-mono">
              {currentCase.coherenceBreakdown.completeness}%
            </span>
            <span className="text-[10px] text-gray-400">
              {currentCase.documents.length} Docs
            </span>
          </div>
        </div>
      </div>

      {/* CENTERPIECE WOW 1: Interactive Living Case Picture (Graph) */}
      <LivingCasePicture />

      {/* WOW 2 & WOW 3: Signature Finding & Explainability Panel */}
      {currentCase.findings.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-gray-100 uppercase tracking-wider flex items-center space-x-2">
              <AlertTriangle className="w-5 h-5 text-rose-400" />
              <span>Active Findings Requiring Officer Review ({currentCase.findings.length})</span>
            </h2>
            <span className="text-xs text-rose-400 font-mono bg-rose-500/10 px-2.5 py-1 rounded border border-rose-500/30">
              UNEXPLAINED VARIANCE DETECTED
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Finding Cards List */}
            <div className="lg:col-span-5 space-y-3">
              {currentCase.findings.map((finding: Finding) => (
                <FindingCard
                  key={finding.id}
                  finding={finding}
                  onSelect={() => setSelectedFinding(finding)}
                />
              ))}
            </div>

            {/* Detailed Explainability Panel */}
            <div className="lg:col-span-7">
              {activeFindings && <FindingDetail finding={activeFindings} />}
            </div>
          </div>
        </div>
      )}

      {/* WOW 5: Evidence Completeness (Required vs Expected) */}
      <CompletenessPanel />

      {/* Evidence Drawer slide-out */}
      <EvidenceDrawer />
    </div>
  );
};
