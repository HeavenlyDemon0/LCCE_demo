import React from 'react';
import { HelpCircle, ExternalLink, UserCheck, Send, Slash, AlertCircle } from 'lucide-react';
import type { Finding } from '../../types';
import { useCaseContext } from '../../context/CaseContext';

interface FindingDetailProps {
  finding: Finding;
}

export const FindingDetail: React.FC<FindingDetailProps> = ({ finding }) => {
  const { handleOfficerAction, openDocumentViewer, currentCase } = useCaseContext();

  return (
    <div className="bg-[#111726] border border-[#1f293d] rounded-2xl p-6 space-y-6 shadow-2xl">
      {/* Explainability Banner Header */}
      <div className="flex items-center justify-between pb-4 border-b border-[#1e293b]">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center border border-amber-500/30">
            <HelpCircle className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400">
              Structured Evidence Justification
            </span>
            <h2 className="text-lg font-bold text-gray-100">Why did LCCE flag this case?</h2>
          </div>
        </div>

        <span className="text-xs font-mono text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-lg border border-emerald-500/20">
          Model Confidence: {finding.modelConfidence}%
        </span>
      </div>

      {/* Structured Metrics Grid */}
      <div className="grid grid-cols-5 gap-3">
        <div className="p-3 rounded-xl bg-[#090d16] border border-[#1f293d] text-center">
          <span className="text-[10px] text-gray-400 uppercase font-semibold block">Evidence Docs</span>
          <span className="text-lg font-bold text-gray-100 font-mono mt-1 block">
            {finding.evidenceCount}
          </span>
        </div>

        <div className="p-3 rounded-xl bg-[#090d16] border border-[#1f293d] text-center">
          <span className="text-[10px] text-gray-400 uppercase font-semibold block">Relationships</span>
          <span className="text-lg font-bold text-blue-400 font-mono mt-1 block">
            {finding.relationshipsEvaluated}
          </span>
        </div>

        <div className="p-3 rounded-xl bg-[#090d16] border border-[#1f293d] text-center">
          <span className="text-[10px] text-gray-400 uppercase font-semibold block">Contradictions</span>
          <span className="text-lg font-bold text-emerald-400 font-mono mt-1 block">0</span>
        </div>

        <div className="p-3 rounded-xl bg-[#090d16] border border-[#1f293d] text-center">
          <span className="text-[10px] text-gray-400 uppercase font-semibold block">Unexplained</span>
          <span className="text-lg font-bold text-rose-400 font-mono mt-1 block">
            {finding.unexplainedRelationships}
          </span>
        </div>

        <div className="p-3 rounded-xl bg-[#090d16] border border-[#1f293d] text-center">
          <span className="text-[10px] text-gray-400 uppercase font-semibold block">Severity</span>
          <span className="text-xs font-bold text-rose-400 uppercase mt-2 block">
            {finding.severity}
          </span>
        </div>
      </div>

      {/* Structured Officer Recommendation */}
      <div className="bg-amber-950/20 border border-amber-500/30 rounded-xl p-4 space-y-2">
        <div className="flex items-center space-x-2 text-xs font-bold text-amber-400 uppercase">
          <AlertCircle className="w-4 h-4 text-amber-400" />
          <span>System Recommendation & Guidance</span>
        </div>
        <p className="text-xs text-amber-200 leading-relaxed font-medium">
          {finding.recommendation}
        </p>
        <p className="text-[10px] text-amber-400/80 italic">
          * Note: Observed bank credits do not automatically equate to taxable net income. Officer verification required.
        </p>
      </div>

      {/* Traceable Source Documents Breakdown */}
      <div className="space-y-3">
        <h4 className="text-xs font-bold text-gray-300 uppercase tracking-wider">
          Evidence Traceability Chain
        </h4>

        <div className="space-y-2.5">
          {finding.sources.map((src, idx) => {
            const docObj = currentCase.documents.find((d) => d.id === src.documentId);
            return (
              <div
                key={idx}
                className="bg-[#090d16] border border-[#1f293d] rounded-xl p-3.5 flex items-center justify-between text-xs hover:border-blue-500/40 transition-all"
              >
                <div className="flex items-start space-x-3">
                  <div className="p-2 rounded-lg bg-blue-600/20 text-blue-400 border border-blue-500/30 shrink-0">
                    <HelpCircle className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="font-bold text-gray-200">{src.documentName}</span>
                      <span className="text-[10px] font-mono text-blue-300 bg-blue-500/10 px-2 py-0.2 rounded border border-blue-500/20">
                        Page {src.page}
                      </span>
                    </div>
                    <p className="text-gray-400 text-[11px] mt-1 font-mono italic">
                      "{src.snippet}"
                    </p>
                  </div>
                </div>

                {docObj && (
                  <button
                    onClick={() => openDocumentViewer(docObj, src.page)}
                    className="flex items-center space-x-1 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow transition-all shrink-0 ml-4 active:scale-95"
                  >
                    <span>View Region</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Officer Action Bar */}
      <div className="pt-4 border-t border-[#1e293b] space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-gray-200 uppercase tracking-wider">
            Officer Decision Bar
          </span>
          <span className="text-[10px] text-gray-400">Status: {finding.status}</span>
        </div>

        <div className="grid grid-cols-4 gap-3">
          <button
            onClick={() => handleOfficerAction(finding.id, 'request_doc')}
            className="flex items-center justify-center space-x-1.5 py-2 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 text-xs font-bold transition-all shadow active:scale-95"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Request Evidence</span>
          </button>

          <button
            onClick={() => handleOfficerAction(finding.id, 'verify')}
            className="flex items-center justify-center space-x-1.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-all shadow active:scale-95"
          >
            <UserCheck className="w-3.5 h-3.5" />
            <span>Mark Verified</span>
          </button>

          <button
            onClick={() => handleOfficerAction(finding.id, 'escalate')}
            className="flex items-center justify-center space-x-1.5 py-2 rounded-xl bg-purple-600/20 hover:bg-purple-600/30 text-purple-300 border border-purple-500/40 text-xs font-bold transition-all shadow active:scale-95"
          >
            <AlertCircle className="w-3.5 h-3.5" />
            <span>Escalate Case</span>
          </button>

          <button
            onClick={() => handleOfficerAction(finding.id, 'dismiss')}
            className="flex items-center justify-center space-x-1.5 py-2 rounded-xl bg-gray-800 hover:bg-gray-700 text-gray-300 border border-gray-700 text-xs font-bold transition-all active:scale-95"
          >
            <Slash className="w-3.5 h-3.5 text-gray-400" />
            <span>Dismiss Finding</span>
          </button>
        </div>
      </div>
    </div>
  );
};
