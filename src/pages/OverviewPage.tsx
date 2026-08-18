import React from 'react';
import { FolderGit2, AlertTriangle, ShieldCheck, CheckCircle2, ArrowUpRight, ChevronRight } from 'lucide-react';
import { useCaseContext } from '../context/CaseContext';

export const OverviewPage: React.FC = () => {
  const { allCases, selectCase, setActiveTab, searchQuery } = useCaseContext();

  const filteredCases = allCases.filter((c) => {
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    return (
      c.id.toLowerCase().includes(q) ||
      c.applicantName.toLowerCase().includes(q) ||
      c.requestType.toLowerCase().includes(q) ||
      c.status.toLowerCase().includes(q)
    );
  });

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto pb-24">
      {/* Page Title */}
      <div>
        <h1 className="text-2xl font-black text-gray-100 uppercase tracking-wider">
          Case Intelligence Overview
        </h1>
        <p className="text-xs text-gray-400 mt-1">
          Monitor evidence completeness, case coherence and findings requiring officer review across active government requests.
        </p>
      </div>

      {/* Four Major Metrics Cards */}
      <div className="grid grid-cols-4 gap-4">
        {/* Metric 1: ACTIVE CASES */}
        <div className="bg-[#111726] border border-[#1f293d] p-5 rounded-2xl space-y-2 shadow-lg">
          <div className="flex items-center justify-between text-xs font-semibold text-gray-400 uppercase tracking-wider">
            <span>Active Cases</span>
            <FolderGit2 className="w-4 h-4 text-blue-400" />
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-3xl font-black font-mono text-gray-100">128</span>
            <span className="text-xs text-emerald-400 font-semibold flex items-center">
              +12 <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          </div>
          <p className="text-[10px] text-gray-500">Across 6 Social Assistance Schemes</p>
        </div>

        {/* Metric 2: REQUIRING REVIEW */}
        <div className="bg-[#111726] border border-[#1f293d] p-5 rounded-2xl space-y-2 shadow-lg">
          <div className="flex items-center justify-between text-xs font-semibold text-gray-400 uppercase tracking-wider">
            <span>Requiring Review</span>
            <AlertTriangle className="w-4 h-4 text-rose-400" />
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-3xl font-black font-mono text-rose-400">17</span>
            <span className="text-xs text-rose-400 font-semibold flex items-center">
              High Priority
            </span>
          </div>
          <p className="text-[10px] text-gray-500">Unexplained evidence variances detected</p>
        </div>

        {/* Metric 3: HIGH-CONFIDENCE FINDINGS */}
        <div className="bg-[#111726] border border-[#1f293d] p-5 rounded-2xl space-y-2 shadow-lg">
          <div className="flex items-center justify-between text-xs font-semibold text-gray-400 uppercase tracking-wider">
            <span>High-Confidence Findings</span>
            <ShieldCheck className="w-4 h-4 text-indigo-400" />
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-3xl font-black font-mono text-indigo-300">6</span>
            <span className="text-xs text-indigo-400 font-semibold">90%+ AI Confidence</span>
          </div>
          <p className="text-[10px] text-gray-500">Source-backed cross-document proofs</p>
        </div>

        {/* Metric 4: EVIDENCE COMPLETENESS */}
        <div className="bg-[#111726] border border-[#1f293d] p-5 rounded-2xl space-y-2 shadow-lg">
          <div className="flex items-center justify-between text-xs font-semibold text-gray-400 uppercase tracking-wider">
            <span>Evidence Completeness</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-3xl font-black font-mono text-emerald-400">91.4%</span>
            <span className="text-xs text-emerald-400 font-semibold">+2.1%</span>
          </div>
          <p className="text-[10px] text-gray-500">Average required document fulfillment</p>
        </div>
      </div>

      {/* Priority Cases Table */}
      <div className="bg-[#111726] border border-[#1f293d] rounded-2xl overflow-hidden shadow-xl space-y-4 p-5">
        <div className="flex items-center justify-between pb-3 border-b border-gray-800">
          <div>
            <h2 className="text-sm font-bold text-gray-100 uppercase tracking-wider">
              Priority Case Workqueue
            </h2>
            <p className="text-xs text-gray-400">Select a case to inspect evidence relationships in the Latent Case Coherence Engine.</p>
          </div>

          <div className="flex items-center space-x-2">
            <span className="text-xs text-gray-400 font-mono">Showing {filteredCases.length} Cases</span>
          </div>
        </div>

        {/* Table View */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-gray-300">
            <thead className="bg-[#090d16] text-[10px] uppercase font-bold text-gray-400 border-b border-gray-800">
              <tr>
                <th className="py-3 px-4">Case ID</th>
                <th className="py-3 px-4">Applicant</th>
                <th className="py-3 px-4">Request Type</th>
                <th className="py-3 px-4 text-center">Docs</th>
                <th className="py-3 px-4 text-center">Coherence</th>
                <th className="py-3 px-4 text-center">Completeness</th>
                <th className="py-3 px-4 text-center">Status</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800/60">
              {filteredCases.map((c) => {
                const isHero = c.id === 'GOV-2026-04172';
                return (
                  <tr
                    key={c.id}
                    onClick={() => {
                      selectCase(c.id);
                      setActiveTab('intelligence');
                    }}
                    className={`hover:bg-[#182238] transition-all cursor-pointer ${
                      isHero ? 'bg-blue-950/20 font-medium' : ''
                    }`}
                  >
                    <td className="py-3.5 px-4 font-mono font-bold text-blue-400">
                      <div className="flex items-center space-x-1.5">
                        <span>{c.id}</span>
                        {isHero && (
                          <span className="text-[9px] bg-indigo-500/20 text-indigo-300 px-1.5 py-0.2 rounded border border-indigo-500/30">
                            HERO DEMO
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 font-bold text-white">{c.applicantName}</td>
                    <td className="py-3.5 px-4 text-gray-300">{c.requestType}</td>
                    <td className="py-3.5 px-4 text-center font-mono">{c.documents.length || 4}</td>
                    <td className="py-3.5 px-4 text-center font-mono font-bold">
                      <span className={c.coherenceScore < 80 ? 'text-rose-400' : 'text-emerald-400'}>
                        {c.coherenceScore} / 100
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-center font-mono font-bold text-emerald-400">
                      {c.completenessScore}%
                    </td>
                    <td className="py-3.5 px-4 text-center">
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded border uppercase ${
                          c.status === 'VERIFIED'
                            ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                            : c.status === 'REVIEW REQUIRED'
                            ? 'bg-rose-500/20 text-rose-300 border-rose-500/40 animate-pulse'
                            : c.status === 'CONFLICT'
                            ? 'bg-rose-500/20 text-rose-300 border-rose-500/40'
                            : 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                        }`}
                      >
                        {c.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <button className="flex items-center space-x-1 text-blue-400 hover:text-blue-300 font-semibold ml-auto text-xs">
                        <span>Open Workstation</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
