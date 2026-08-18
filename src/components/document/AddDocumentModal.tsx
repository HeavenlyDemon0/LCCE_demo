import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, FileText, UploadCloud, Building2, CheckCircle2 } from 'lucide-react';
import { useCaseContext } from '../../context/CaseContext';

export const AddDocumentModal: React.FC = () => {
  const {
    isAddDocModalOpen,
    setIsAddDocModalOpen,
    addBankStatementDemo,
    addPropertyRecordDemo,
    bankStatementAdded,
    propertyRecordAdded,
    setActiveTab
  } = useCaseContext();

  if (!isAddDocModalOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-hidden flex items-center justify-center bg-black/75 backdrop-blur-sm p-6">
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          className="w-full max-w-xl bg-[#0d1322] border border-[#1e293b] rounded-2xl shadow-2xl overflow-hidden p-6 space-y-6"
        >
          {/* Header */}
          <div className="flex items-center justify-between pb-4 border-b border-[#1e293b]">
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 rounded-xl bg-blue-600/20 text-blue-400 flex items-center justify-center border border-blue-500/30">
                <UploadCloud className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-gray-100">Ingest Document Into Case</h3>
                <p className="text-xs text-gray-400">Select synthetic evidence to simulate LCCE case picture updates.</p>
              </div>
            </div>
            <button
              onClick={() => setIsAddDocModalOpen(false)}
              className="p-1.5 rounded-lg bg-gray-800 text-gray-400 hover:text-white border border-gray-700"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Demo Documents Selection */}
          <div className="space-y-4">
            <p className="text-xs font-semibold text-gray-300 uppercase tracking-wider">
              Available Demonstration Artifacts
            </p>

            {/* Option 1: Bank Statement */}
            <div
              onClick={() => {
                if (!bankStatementAdded) {
                  setActiveTab('intelligence');
                  addBankStatementDemo();
                }
              }}
              className={`p-4 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
                bankStatementAdded
                  ? 'bg-emerald-950/20 border-emerald-500/30 text-emerald-300 opacity-80 cursor-default'
                  : 'bg-[#111726] border-amber-500/40 hover:bg-[#182238] hover:border-amber-400 text-gray-200 shadow-md'
              }`}
            >
              <div className="flex items-start space-x-3">
                <div className="p-2.5 rounded-lg bg-amber-500/20 text-amber-400 border border-amber-500/30 shrink-0">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center space-x-2">
                    <h4 className="text-sm font-bold text-white">BankStatement_02.pdf</h4>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40">
                      Primary Conflict Demo
                    </span>
                  </div>
                  <p className="text-xs text-gray-400 mt-1">
                    State Bank 3-Month Statement (Observed credits ₹8.7L vs declared ₹4.2L).
                  </p>
                  <p className="text-[11px] text-amber-400/90 font-medium mt-1">
                    Effect: Shifts Case Coherence from 91 → 72 and generates Financial Finding.
                  </p>
                </div>
              </div>

              {bankStatementAdded ? (
                <div className="flex items-center space-x-1 text-xs font-bold text-emerald-400">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>INGESTED</span>
                </div>
              ) : (
                <button className="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-gray-950 text-xs font-bold transition-all shadow-md shrink-0">
                  Ingest & Process
                </button>
              )}
            </div>

            {/* Option 2: Property Record */}
            <div
              onClick={() => {
                if (bankStatementAdded && !propertyRecordAdded) {
                  setActiveTab('intelligence');
                  addPropertyRecordDemo();
                }
              }}
              className={`p-4 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
                propertyRecordAdded
                  ? 'bg-emerald-950/20 border-emerald-500/30 text-emerald-300 opacity-80 cursor-default'
                  : bankStatementAdded
                  ? 'bg-[#111726] border-indigo-500/40 hover:bg-[#182238] hover:border-indigo-400 text-gray-200 shadow-md'
                  : 'bg-gray-900/50 border-gray-800 text-gray-500 cursor-not-allowed opacity-60'
              }`}
            >
              <div className="flex items-start space-x-3">
                <div className="p-2.5 rounded-lg bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 shrink-0">
                  <Building2 className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center space-x-2">
                    <h4 className="text-sm font-bold text-white">PropertyRecord_01.pdf</h4>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/40">
                      Evidence Enrichment Demo
                    </span>
                  </div>
                  <p className="text-xs text-gray-400 mt-1">
                    Registration Department Extract (Residential property valued at ₹42L).
                  </p>
                  <p className="text-[11px] text-indigo-300/90 font-medium mt-1">
                    Effect: Expands Living Case Graph dynamically with new asset node.
                  </p>
                </div>
              </div>

              {propertyRecordAdded ? (
                <div className="flex items-center space-x-1 text-xs font-bold text-emerald-400">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>INGESTED</span>
                </div>
              ) : bankStatementAdded ? (
                <button className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition-all shadow-md shrink-0">
                  Ingest & Enrich
                </button>
              ) : (
                <span className="text-[10px] font-semibold text-gray-500 uppercase">
                  Requires Bank Statement First
                </span>
              )}
            </div>
          </div>

          <div className="pt-3 border-t border-[#1e293b] flex items-center justify-between text-xs text-gray-400">
            <span>Deterministic local intelligence simulation</span>
            <button
              onClick={() => setIsAddDocModalOpen(false)}
              className="px-4 py-1.5 rounded-lg bg-gray-800 hover:bg-gray-700 text-gray-300 font-semibold"
            >
              Close
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
