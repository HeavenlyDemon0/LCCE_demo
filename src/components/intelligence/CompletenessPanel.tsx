import React from 'react';
import { CheckCircle2, AlertCircle, ShieldAlert, Sparkles } from 'lucide-react';
import { useCaseContext } from '../../context/CaseContext';

export const CompletenessPanel: React.FC = () => {
  const { currentCase } = useCaseContext();

  const requiredDocs = currentCase.expectedDocuments.filter((d) => d.isRequired);
  const expectedDocs = currentCase.expectedDocuments.filter((d) => !d.isRequired);

  const requiredPresentCount = requiredDocs.filter((d) => d.status === 'PRESENT').length;
  const requiredPercent = Math.round((requiredPresentCount / requiredDocs.length) * 100);

  const expectedPresentCount = expectedDocs.filter((d) => d.status === 'PRESENT').length;
  const expectedPercent = Math.round((expectedPresentCount / expectedDocs.length) * 100);

  return (
    <div className="bg-[#111726] border border-[#1f293d] rounded-2xl p-6 space-y-6 shadow-xl">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-[#1e293b]">
        <div>
          <div className="flex items-center space-x-2">
            <ShieldAlert className="w-5 h-5 text-indigo-400" />
            <h3 className="text-sm font-bold text-gray-100 uppercase tracking-wider">
              Evidence Completeness Engine
            </h3>
          </div>
          <p className="text-xs text-gray-400 mt-0.5">
            Differentiates explicit workflow requirements from contextual expectations learned across 1,284 similar cases.
          </p>
        </div>

        <div className="text-right">
          <span className="text-[10px] text-gray-400 uppercase font-semibold block">Overall Score</span>
          <span className="text-2xl font-black text-emerald-400 font-mono">
            {currentCase.completenessScore}%
          </span>
        </div>
      </div>

      {/* Required vs Expected Breakdown Cards */}
      <div className="grid grid-cols-2 gap-4">
        {/* REQUIRED EVIDENCE */}
        <div className="bg-[#090d16] border border-[#1f293d] rounded-xl p-4 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider flex items-center space-x-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>REQUIRED EVIDENCE (Explicit Rules)</span>
            </span>
            <span className="text-xs font-mono font-bold text-emerald-400">
              {requiredPercent}% ({requiredPresentCount}/{requiredDocs.length})
            </span>
          </div>

          <div className="space-y-2">
            {requiredDocs.map((doc) => (
              <div
                key={doc.id}
                className="flex items-center justify-between p-2.5 rounded-lg bg-[#111726] border border-gray-800 text-xs"
              >
                <span className="font-semibold text-gray-200">{doc.name}</span>
                <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                  ✓ PRESENT
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* EXPECTED EVIDENCE */}
        <div className="bg-[#090d16] border border-[#1f293d] rounded-xl p-4 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center space-x-1.5">
              <AlertCircle className="w-4 h-4 text-amber-400" />
              <span>EXPECTED EVIDENCE (Learned Patterns)</span>
            </span>
            <span className="text-xs font-mono font-bold text-amber-400">
              {expectedPercent}% ({expectedPresentCount}/{expectedDocs.length})
            </span>
          </div>

          <div className="space-y-2">
            {expectedDocs.map((doc) => (
              <div
                key={doc.id}
                className="p-2.5 rounded-lg bg-[#111726] border border-gray-800 text-xs space-y-1"
              >
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-gray-200">{doc.name}</span>
                  {doc.status === 'PRESENT' ? (
                    <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                      ✓ PRESENT
                    </span>
                  ) : (
                    <span className="text-[10px] font-bold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                      ⚠ NOT OBSERVED
                    </span>
                  )}
                </div>

                {doc.observedInSimilarCasesPercent && (
                  <div className="flex items-center justify-between text-[10px] text-gray-400 pt-1 border-t border-gray-800/60">
                    <span>Observed in similar cases: {doc.observedInSimilarCasesPercent}%</span>
                    <span className="text-indigo-300 font-mono">{doc.confidence} CONFIDENCE</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Case Pattern Context Card */}
      <div className="bg-indigo-950/20 border border-indigo-500/30 rounded-xl p-4 flex items-center justify-between text-xs">
        <div className="flex items-center space-x-3">
          <div className="p-2 rounded-lg bg-indigo-500/20 text-indigo-400 border border-indigo-500/30">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h4 className="font-bold text-indigo-200 uppercase tracking-wider text-[11px]">
              Case Pattern Context (1,284 Comparable Historical Cases)
            </h4>
            <p className="text-gray-300 text-[11px] mt-0.5">
              Standard Pattern: Application + Identity Proof + Income Cert + Bank Statement. Missing expected documents represent statistical expectations, never automatic rejection rules.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
