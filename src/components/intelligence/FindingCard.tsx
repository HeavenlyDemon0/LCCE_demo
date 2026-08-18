import React from 'react';
import { AlertTriangle, ChevronRight, FileText } from 'lucide-react';
import type { Finding } from '../../types';
import { useCaseContext } from '../../context/CaseContext';

interface FindingCardProps {
  finding: Finding;
  onSelect?: () => void;
}

export const FindingCard: React.FC<FindingCardProps> = ({ finding, onSelect }) => {
  const { openDocumentViewer, currentCase } = useCaseContext();

  const getSeverityBadge = () => {
    switch (finding.severity) {
      case 'HIGH':
        return 'bg-rose-500/20 text-rose-300 border-rose-500/40 animate-pulse';
      case 'MEDIUM':
        return 'bg-amber-500/20 text-amber-300 border-amber-500/40';
      case 'LOW':
        return 'bg-blue-500/20 text-blue-300 border-blue-500/40';
    }
  };

  const getStatusBadge = () => {
    switch (finding.status) {
      case 'OPEN':
        return 'bg-rose-500/10 text-rose-400 border-rose-500/20';
      case 'ACTION REQUESTED':
        return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
      case 'VERIFIED':
        return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
      case 'DISMISSED':
        return 'bg-gray-800 text-gray-400 border-gray-700';
      case 'ESCALATED':
        return 'bg-purple-500/10 text-purple-400 border-purple-500/20';
    }
  };

  return (
    <div
      onClick={onSelect}
      className="bg-[#111726] border border-rose-500/30 hover:border-rose-500/60 rounded-xl p-5 space-y-4 shadow-lg transition-all cursor-pointer"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2.5">
          <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0" />
          <span className={`text-[10px] font-bold px-2 py-0.5 rounded border uppercase ${getSeverityBadge()}`}>
            {finding.severity} SEVERITY
          </span>
          <span className={`text-[10px] font-bold px-2 py-0.5 rounded border uppercase ${getStatusBadge()}`}>
            {finding.status}
          </span>
        </div>
        <span className="text-[11px] font-mono text-gray-400">
          Confidence: <strong className="text-emerald-400">{finding.modelConfidence}%</strong>
        </span>
      </div>

      {/* Finding Title & Description */}
      <div>
        <h3 className="text-base font-bold text-gray-100">{finding.title}</h3>
        <p className="text-xs text-gray-300 mt-1 leading-relaxed">
          {finding.description}
        </p>
      </div>

      {/* Evidence Summary Table */}
      <div className="bg-[#090d16] border border-[#1f293d] rounded-lg p-3 space-y-2 text-xs">
        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">
          Cross-Document Evidence Summary
        </span>

        <div className="grid grid-cols-3 gap-2 pt-1 border-t border-gray-800">
          <div className="p-2 rounded bg-blue-950/20 border border-blue-500/20">
            <span className="text-[9px] text-blue-400 uppercase font-bold block">Declared Profile</span>
            <span className="font-semibold text-gray-200 block text-xs mt-0.5 truncate">
              ₹4.2L Annual
            </span>
          </div>

          <div className="p-2 rounded bg-indigo-950/20 border border-indigo-500/20">
            <span className="text-[9px] text-indigo-400 uppercase font-bold block">Revenue Certified</span>
            <span className="font-semibold text-gray-200 block text-xs mt-0.5 truncate">
              ₹4.1L Annual
            </span>
          </div>

          <div className="p-2 rounded bg-rose-950/30 border border-rose-500/40">
            <span className="text-[9px] text-rose-400 uppercase font-bold block">Observed Bank Activity</span>
            <span className="font-semibold text-rose-200 block text-xs mt-0.5 truncate font-mono">
              ₹8.7L Credits (3 Mo)
            </span>
          </div>
        </div>
      </div>

      {/* Evidence Source Chips */}
      <div className="pt-2 border-t border-gray-800 flex items-center justify-between text-xs">
        <div className="flex items-center space-x-2">
          <span className="text-gray-400 text-[11px]">Sources:</span>
          {finding.sources.map((src, idx) => {
            const docObj = currentCase.documents.find((d) => d.id === src.documentId);
            return (
              <button
                key={idx}
                onClick={(e) => {
                  e.stopPropagation();
                  if (docObj) openDocumentViewer(docObj, src.page);
                }}
                className="flex items-center space-x-1 px-2 py-0.5 rounded bg-gray-800 hover:bg-gray-700 text-blue-300 text-[10px] font-medium border border-gray-700 transition-all"
              >
                <FileText className="w-3 h-3 text-blue-400" />
                <span>{src.documentName} (Pg {src.page})</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center space-x-1 text-blue-400 text-xs font-semibold">
          <span>View Deep Intelligence</span>
          <ChevronRight className="w-4 h-4" />
        </div>
      </div>
    </div>
  );
};
