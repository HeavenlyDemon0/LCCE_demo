import React from 'react';
import { motion } from 'framer-motion';
import { Link2, ExternalLink, AlertTriangle, CheckCircle2, GitCommitVertical } from 'lucide-react';
import type { EvidenceChainStep } from '../../types';
import { useCaseContext } from '../../context/CaseContext';

interface EvidenceChainProps {
  chain: EvidenceChainStep[];
}

export const EvidenceChain: React.FC<EvidenceChainProps> = ({ chain }) => {
  const { currentCase, openDocumentViewer } = useCaseContext();

  const handleView = (step: EvidenceChainStep) => {
    if (!step.documentId || step.isTerminal) return;
    const doc = currentCase.documents.find((d) => d.id === step.documentId);
    if (doc) openDocumentViewer(doc, step.page);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.2 }}
      className="bg-[#111726] border border-[#1f293d] rounded-2xl p-6 shadow-xl"
    >
      {/* Header */}
      <div className="flex items-center space-x-3 pb-4 mb-5 border-b border-[#1e293b]">
        <div className="w-9 h-9 rounded-xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center">
          <Link2 className="w-5 h-5 text-blue-400" />
        </div>
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-blue-400">LCCE — Evidence Chain</span>
          <h3 className="text-base font-bold text-gray-100">How was this finding generated?</h3>
        </div>
      </div>

      {/* Chain */}
      <div className="relative">
        {chain.map((step, i) => {
          const isLast = i === chain.length - 1;
          const isTerminal = step.isTerminal;
          const isFlagged = step.isFlagged;

          return (
            <div key={i} className="flex items-stretch">
              {/* Left rail */}
              <div className="flex flex-col items-center w-8 shrink-0 mr-4">
                <div
                  className={`w-7 h-7 rounded-full border-2 flex items-center justify-center shrink-0 ${
                    isTerminal
                      ? 'border-rose-500 bg-rose-500/20'
                      : isFlagged
                      ? 'border-amber-500 bg-amber-500/20'
                      : 'border-emerald-500 bg-emerald-500/20'
                  }`}
                >
                  {isTerminal ? (
                    <AlertTriangle className="w-3.5 h-3.5 text-rose-400" />
                  ) : (
                    <CheckCircle2 className={`w-3.5 h-3.5 ${isFlagged ? 'text-amber-400' : 'text-emerald-400'}`} />
                  )}
                </div>
                {!isLast && (
                  <div className="flex-1 flex flex-col items-center mt-1">
                    <GitCommitVertical className="w-4 h-4 text-gray-700 -mt-1" />
                    <div className={`flex-1 w-0.5 mt-0 ${isFlagged ? 'bg-amber-500/40' : 'bg-gray-700'}`} />
                  </div>
                )}
              </div>

              {/* Content card */}
              <div className={`flex-1 mb-3 ${!isLast ? 'mb-4' : ''}`}>
                <div
                  className={`p-3.5 rounded-xl border transition-all ${
                    isTerminal
                      ? 'bg-rose-950/20 border-rose-500/40'
                      : isFlagged
                      ? 'bg-amber-950/20 border-amber-500/40'
                      : 'bg-[#090d16] border-[#1f293d]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <p className={`text-xs font-bold truncate ${
                        isTerminal ? 'text-rose-300' : isFlagged ? 'text-amber-300' : 'text-gray-200'
                      }`}>
                        {step.documentName}
                      </p>
                      <p className={`text-sm font-black mt-0.5 font-mono ${
                        isTerminal ? 'text-rose-200' : isFlagged ? 'text-amber-200' : 'text-gray-100'
                      }`}>
                        {step.value}
                      </p>
                      {!isTerminal && (
                        <p className="text-[10px] text-gray-500 mt-1">
                          Source: Page {step.page}
                        </p>
                      )}
                    </div>
                    {!isTerminal && step.documentId && (
                      <button
                        onClick={() => handleView(step)}
                        className={`flex items-center space-x-1 px-2.5 py-1.5 rounded-lg text-[10px] font-bold shrink-0 transition-all active:scale-95 ${
                          isFlagged
                            ? 'bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40'
                            : 'bg-blue-600/20 hover:bg-blue-600/30 text-blue-300 border border-blue-500/40'
                        }`}
                      >
                        <span>View</span>
                        <ExternalLink className="w-3 h-3" />
                      </button>
                    )}
                  </div>

                  {isFlagged && !isTerminal && (
                    <div className="mt-2 pt-2 border-t border-amber-500/20 text-[10px] text-amber-400 flex items-center space-x-1">
                      <AlertTriangle className="w-3 h-3" />
                      <span>This evidence introduced the unexplained variance</span>
                    </div>
                  )}
                  {isTerminal && (
                    <div className="mt-2 pt-2 border-t border-rose-500/20 text-[10px] text-rose-400">
                      LCCE generated this finding based on the above evidence chain. Requires officer decision.
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
};
