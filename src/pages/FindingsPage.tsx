import React, { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { useCaseContext } from '../context/CaseContext';

export const FindingsPage: React.FC = () => {
  const { allCases, selectCase, setActiveTab } = useCaseContext();
  const [severityFilter, setSeverityFilter] = useState<string>('ALL');

  const allFindingsList = allCases.flatMap((c) =>
    c.findings.map((f) => ({ ...f, caseId: c.id, applicantName: c.applicantName }))
  );

  const filtered = allFindingsList.filter((f) => {
    if (severityFilter === 'ALL') return true;
    return f.severity === severityFilter;
  });

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto pb-24">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-gray-100 uppercase tracking-wider">
            Findings Center
          </h1>
          <p className="text-xs text-gray-400 mt-1">
            Centralized hub of cross-document coherence findings requiring manual officer review.
          </p>
        </div>

        {/* Severity Tabs */}
        <div className="flex items-center space-x-2 bg-[#111726] border border-[#1f293d] p-1.5 rounded-xl text-xs">
          {['ALL', 'HIGH', 'MEDIUM', 'LOW'].map((sev) => (
            <button
              key={sev}
              onClick={() => setSeverityFilter(sev)}
              className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
                severityFilter === sev
                  ? 'bg-blue-600 text-white shadow'
                  : 'text-gray-400 hover:text-gray-200'
              }`}
            >
              {sev}
            </button>
          ))}
        </div>
      </div>

      {/* Findings List */}
      <div className="space-y-4">
        {filtered.map((finding) => (
          <div
            key={finding.id}
            onClick={() => {
              selectCase(finding.caseId);
              setActiveTab('intelligence');
            }}
            className="bg-[#111726] border border-rose-500/30 hover:border-rose-500/60 rounded-2xl p-6 space-y-4 shadow-xl transition-all cursor-pointer"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <span className="text-xs font-mono font-bold text-blue-400 bg-blue-500/10 px-2.5 py-1 rounded border border-blue-500/20">
                  {finding.caseId}
                </span>
                <span className="text-sm font-bold text-white">{finding.applicantName}</span>
              </div>

              <div className="flex items-center space-x-2">
                <span
                  className={`text-[10px] font-bold px-2.5 py-0.5 rounded border uppercase ${
                    finding.severity === 'HIGH'
                      ? 'bg-rose-500/20 text-rose-300 border-rose-500/40 animate-pulse'
                      : 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                  }`}
                >
                  {finding.severity} SEVERITY
                </span>
                <span className="text-[10px] font-bold px-2.5 py-0.5 rounded bg-gray-800 text-gray-300 border border-gray-700 uppercase">
                  {finding.status}
                </span>
              </div>
            </div>

            <div>
              <h3 className="text-base font-bold text-gray-100">{finding.title}</h3>
              <p className="text-xs text-gray-300 mt-1 leading-relaxed">{finding.description}</p>
            </div>

            <div className="bg-[#090d16] border border-gray-800 rounded-xl p-4 space-y-2 text-xs">
              <span className="text-[10px] text-gray-400 uppercase font-bold tracking-wider">
                System Guidance
              </span>
              <p className="text-amber-200 leading-relaxed font-medium">{finding.recommendation}</p>
            </div>

            <div className="pt-2 border-t border-gray-800 flex items-center justify-between text-xs text-blue-400 font-semibold">
              <span>Open Case Workstation & Evidence Trace</span>
              <ChevronRight className="w-4 h-4" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
