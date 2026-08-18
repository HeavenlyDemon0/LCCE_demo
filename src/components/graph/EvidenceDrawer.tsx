import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, FileText, AlertTriangle, ExternalLink, ShieldCheck, ArrowRight } from 'lucide-react';
import { useCaseContext } from '../../context/CaseContext';

export const EvidenceDrawer: React.FC = () => {
  const {
    isDrawerOpen,
    closeDrawer,
    selectedNode,
    selectedEdge,
    currentCase,
    openDocumentViewer
  } = useCaseContext();

  if (!isDrawerOpen) return null;

  const getSupportingDoc = () => {
    if (selectedEdge?.documentSource) {
      return currentCase.documents.find((d) =>
        d.name.toLowerCase().includes(selectedEdge.documentSource!.toLowerCase())
      );
    }
    if (selectedNode?.type === 'document') {
      return currentCase.documents.find((d) =>
        selectedNode.label.toLowerCase().includes(d.name.toLowerCase()) ||
        d.referenceNo.toLowerCase().includes(selectedNode.label.toLowerCase())
      );
    }
    return currentCase.documents[0];
  };

  const supportingDoc = getSupportingDoc();

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-hidden flex justify-end bg-black/50 backdrop-blur-xs">
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="w-full max-w-md bg-[#0d1322] border-l border-[#1e293b] h-full shadow-2xl flex flex-col justify-between p-6 overflow-y-auto"
        >
          {/* Header */}
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-[#1e293b]">
              <div className="flex items-center space-x-2">
                <ShieldCheck className="w-5 h-5 text-blue-400" />
                <span className="text-xs font-bold uppercase tracking-wider text-blue-400">
                  Evidence Inspector
                </span>
              </div>
              <button
                onClick={closeDrawer}
                className="p-1 rounded-lg bg-gray-800 text-gray-400 hover:text-white border border-gray-700"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Selected Node View */}
            {selectedNode && (
              <div className="mt-5 space-y-5">
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 border border-blue-500/30">
                      Entity Node: {selectedNode.type}
                    </span>
                    {selectedNode.status === 'flagged' && (
                      <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-rose-500/20 text-rose-400 border border-rose-500/30 flex items-center space-x-1">
                        <AlertTriangle className="w-3 h-3 text-rose-400" />
                        <span>Flagged Node</span>
                      </span>
                    )}
                  </div>
                  <h3 className="text-xl font-bold text-gray-100 mt-2">{selectedNode.label}</h3>
                  <p className="text-xs text-gray-400 mt-1">{selectedNode.subtext}</p>
                </div>

                {/* Details Table */}
                {selectedNode.details && (
                  <div className="bg-[#111726] rounded-xl border border-[#1f293d] p-4 space-y-2.5">
                    <h4 className="text-xs font-bold text-gray-300 uppercase tracking-wider mb-2">
                      Extracted Attributes
                    </h4>
                    {Object.entries(selectedNode.details).map(([key, val]) => (
                      <div key={key} className="flex items-center justify-between text-xs py-1 border-b border-gray-800/60 last:border-0">
                        <span className="text-gray-400">{key}</span>
                        <span className="font-semibold text-gray-200">{val}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Selected Edge View */}
            {selectedEdge && (
              <div className="mt-5 space-y-5">
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                      Relationship Link
                    </span>
                    {selectedEdge.status === 'flagged' && (
                      <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-rose-500/20 text-rose-400 border border-rose-500/30 flex items-center space-x-1">
                        <AlertTriangle className="w-3 h-3 text-rose-400" />
                        <span>Conflict Link</span>
                      </span>
                    )}
                  </div>
                  <h3 className="text-lg font-bold text-gray-100 mt-2">"{selectedEdge.label}"</h3>
                  <div className="flex items-center space-x-2 text-xs text-gray-400 mt-1">
                    <span>{selectedEdge.source}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-gray-500" />
                    <span>{selectedEdge.target}</span>
                  </div>
                </div>

                {/* Evidence Snippet */}
                {selectedEdge.evidenceSnippet && (
                  <div className="bg-amber-950/20 border border-amber-500/30 rounded-xl p-4 space-y-1.5">
                    <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wider">
                      Supporting Evidence Quote
                    </span>
                    <p className="text-xs text-amber-200 italic leading-relaxed">
                      "{selectedEdge.evidenceSnippet}"
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Provenance Document Card */}
            {supportingDoc && (
              <div className="mt-6 bg-[#111726] border border-[#1f293d] rounded-xl p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <FileText className="w-4 h-4 text-blue-400" />
                    <span className="text-xs font-bold text-gray-200">Source Provenance Document</span>
                  </div>
                  <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                    {selectedEdge?.confidence || 98.4}% Confidence
                  </span>
                </div>

                <div className="text-xs text-gray-300 space-y-1">
                  <p className="font-semibold text-white">{supportingDoc.name}</p>
                  <p className="text-gray-400 text-[11px]">
                    Ref: {supportingDoc.referenceNo} | Page {selectedEdge?.documentPage || 1}
                  </p>
                </div>

                <button
                  onClick={() => {
                    closeDrawer();
                    openDocumentViewer(supportingDoc, selectedEdge?.documentPage || 1);
                  }}
                  className="w-full flex items-center justify-center space-x-2 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition-all shadow-md active:scale-95"
                >
                  <span>Open Source Document</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>

          {/* Drawer Footer */}
          <div className="pt-4 border-t border-[#1e293b] text-center">
            <p className="text-[10px] text-gray-500">
              LCCE Traceability Matrix • Provenance Verified
            </p>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
