import React, { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { useCaseContext } from '../context/CaseContext';

export const CasesPage: React.FC = () => {
  const { allCases, selectCase, setActiveTab, searchQuery } = useCaseContext();
  const [filterStatus, setFilterStatus] = useState<string>('ALL');

  const filtered = allCases.filter((c) => {
    const matchesSearch =
      !searchQuery ||
      c.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.applicantName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.requestType.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = filterStatus === 'ALL' || c.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto pb-24">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-gray-100 uppercase tracking-wider">
            Case Repository Index
          </h1>
          <p className="text-xs text-gray-400 mt-1">
            Access multi-document government cases managed by the Latent Case Coherence Engine.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center space-x-2 bg-[#111726] border border-[#1f293d] p-1.5 rounded-xl text-xs">
          {['ALL', 'VERIFIED', 'REVIEW REQUIRED', 'CONFLICT', 'INCOMPLETE'].map((st) => (
            <button
              key={st}
              onClick={() => setFilterStatus(st)}
              className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
                filterStatus === st
                  ? 'bg-blue-600 text-white shadow'
                  : 'text-gray-400 hover:text-gray-200'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Case Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((c) => {
          const isHero = c.id === 'GOV-2026-04172';
          return (
            <div
              key={c.id}
              onClick={() => {
                selectCase(c.id);
                setActiveTab('intelligence');
              }}
              className={`bg-[#111726] border rounded-2xl p-5 space-y-4 shadow-lg hover:border-blue-500/60 transition-all cursor-pointer ${
                isHero ? 'border-blue-500/80 bg-gradient-to-b from-[#111726] to-[#0c1324]' : 'border-[#1f293d]'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span className="text-xs font-mono font-bold text-blue-400 bg-blue-500/10 px-2.5 py-1 rounded border border-blue-500/20">
                    {c.id}
                  </span>
                  {isHero && (
                    <span className="text-[10px] font-bold bg-indigo-500/20 text-indigo-300 px-2 py-0.5 rounded border border-indigo-500/40">
                      HERO SHOWCASE
                    </span>
                  )}
                </div>

                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded border uppercase ${
                    c.status === 'VERIFIED'
                      ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                      : c.status === 'REVIEW REQUIRED'
                      ? 'bg-rose-500/20 text-rose-300 border-rose-500/40 animate-pulse'
                      : 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                  }`}
                >
                  {c.status}
                </span>
              </div>

              <div>
                <h3 className="text-base font-bold text-white">{c.applicantName}</h3>
                <p className="text-xs text-gray-400 mt-0.5">{c.requestType}</p>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-2 border-t border-gray-800 text-xs">
                <div className="bg-[#090d16] p-2 rounded-lg border border-gray-800">
                  <span className="text-[10px] text-gray-500 uppercase font-semibold block">Case Coherence</span>
                  <span className={`font-mono font-bold text-sm ${c.coherenceScore < 80 ? 'text-rose-400' : 'text-emerald-400'}`}>
                    {c.coherenceScore} / 100
                  </span>
                </div>
                <div className="bg-[#090d16] p-2 rounded-lg border border-gray-800">
                  <span className="text-[10px] text-gray-500 uppercase font-semibold block">Completeness</span>
                  <span className="font-mono font-bold text-sm text-emerald-400">
                    {c.completenessScore}%
                  </span>
                </div>
              </div>

              <div className="pt-2 flex items-center justify-between text-xs text-blue-400 font-semibold">
                <span>Launch Case Intelligence</span>
                <ChevronRight className="w-4 h-4" />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
