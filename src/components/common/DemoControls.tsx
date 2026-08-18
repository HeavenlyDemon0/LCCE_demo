import React from 'react';
import { RotateCcw, FilePlus, Sparkles, Building2, CheckCircle2 } from 'lucide-react';
import { useCaseContext } from '../../context/CaseContext';

export const DemoControls: React.FC = () => {
  const {
    resetDemo,
    addBankStatementDemo,
    addPropertyRecordDemo,
    bankStatementAdded,
    propertyRecordAdded,
    isProcessing,
    setActiveTab
  } = useCaseContext();

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 bg-[#0d1322]/95 border border-[#2e3b52] rounded-xl shadow-2xl px-4 py-2.5 flex items-center space-x-3 backdrop-blur-lg">
      <div className="flex items-center space-x-2 border-r border-[#1e293b] pr-3">
        <Sparkles className="w-4 h-4 text-amber-400 animate-spin" style={{ animationDuration: '6s' }} />
        <div>
          <p className="text-[11px] font-bold text-gray-200 uppercase tracking-wider">Demo Quick Actions</p>
          <p className="text-[9px] text-gray-400">1-Click Evaluator Presets</p>
        </div>
      </div>

      {/* Preset 1: Simulate Bank Statement Ingestion */}
      <button
        onClick={() => {
          setActiveTab('intelligence');
          addBankStatementDemo();
        }}
        disabled={bankStatementAdded || isProcessing}
        className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
          bankStatementAdded
            ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
            : 'bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 shadow-sm shadow-amber-900/30 active:scale-95'
        }`}
      >
        {bankStatementAdded ? (
          <>
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            <span>Bank Statement Added (Score: 72)</span>
          </>
        ) : (
          <>
            <FilePlus className="w-3.5 h-3.5 text-amber-400" />
            <span>+ Add Bank Statement (Conflict Demo)</span>
          </>
        )}
      </button>

      {/* Preset 2: Simulate Property Record Ingestion */}
      <button
        onClick={() => {
          setActiveTab('intelligence');
          addPropertyRecordDemo();
        }}
        disabled={propertyRecordAdded || isProcessing}
        className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
          propertyRecordAdded
            ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
            : bankStatementAdded
            ? 'bg-indigo-600/30 hover:bg-indigo-600/40 text-indigo-300 border border-indigo-500/40 shadow-sm active:scale-95'
            : 'bg-gray-800 text-gray-500 border border-gray-700 cursor-not-allowed opacity-60'
        }`}
      >
        {propertyRecordAdded ? (
          <>
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            <span>Property Record Added (₹42L Node)</span>
          </>
        ) : (
          <>
            <Building2 className="w-3.5 h-3.5 text-indigo-400" />
            <span>+ Add Property Record (Enrichment Demo)</span>
          </>
        )}
      </button>

      {/* Reset Button */}
      <button
        onClick={resetDemo}
        className="flex items-center space-x-1.5 px-2.5 py-1.5 rounded-lg bg-gray-800 hover:bg-gray-700 text-gray-300 text-xs font-medium border border-gray-700 transition-all active:scale-95"
        title="Restore original case state (Coherence 91, 4 documents)"
      >
        <RotateCcw className="w-3.5 h-3.5 text-gray-400" />
        <span>Reset Demo</span>
      </button>
    </div>
  );
};
