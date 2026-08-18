import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, FileText, ChevronLeft, ChevronRight, Eye } from 'lucide-react';
import { useCaseContext } from '../../context/CaseContext';

export const DocumentViewer: React.FC = () => {
  const {
    isDocViewerOpen,
    closeDocumentViewer,
    selectedDocument,
    selectedDocumentPage,
    highlightedFieldId
  } = useCaseContext();

  const [activePageNum, setActivePageNum] = useState<number>(selectedDocumentPage || 1);
  const [activeHighlightId, setActiveHighlightId] = useState<string | null>(highlightedFieldId || null);

  if (!isDocViewerOpen || !selectedDocument) return null;

  const currentPage =
    selectedDocument.contentPages.find((p) => p.pageNumber === activePageNum) ||
    selectedDocument.contentPages[0];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-hidden flex items-center justify-center bg-black/80 backdrop-blur-sm p-6">
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          className="w-full max-w-6xl h-[90vh] bg-[#0d1322] border border-[#1e293b] rounded-2xl shadow-2xl flex flex-col overflow-hidden"
        >
          {/* Top Bar */}
          <div className="h-14 bg-[#111726] border-b border-[#1e293b] px-6 flex items-center justify-between shrink-0">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 rounded-lg bg-blue-600/20 text-blue-400 flex items-center justify-center border border-blue-500/30">
                <FileText className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-gray-100 flex items-center space-x-2">
                  <span>{selectedDocument.name}</span>
                  <span className="text-[10px] font-mono bg-gray-800 text-gray-300 px-2 py-0.5 rounded border border-gray-700">
                    {selectedDocument.referenceNo}
                  </span>
                </h3>
                <p className="text-[10px] text-gray-400">
                  {selectedDocument.issuingAuthority} • Uploaded {selectedDocument.uploadedAt}
                </p>
              </div>
            </div>

            {/* Page Navigation & Close */}
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 bg-gray-900 px-3 py-1 rounded-lg border border-gray-800 text-xs">
                <button
                  disabled={activePageNum <= 1}
                  onClick={() => setActivePageNum((p) => Math.max(1, p - 1))}
                  className="p-1 rounded hover:bg-gray-800 text-gray-400 hover:text-white disabled:opacity-30"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="text-gray-300 font-medium">
                  Page {activePageNum} of {selectedDocument.pages}
                </span>
                <button
                  disabled={activePageNum >= selectedDocument.pages}
                  onClick={() => setActivePageNum((p) => Math.min(selectedDocument.pages, p + 1))}
                  className="p-1 rounded hover:bg-gray-800 text-gray-400 hover:text-white disabled:opacity-30"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <button
                onClick={closeDocumentViewer}
                className="p-2 rounded-lg bg-gray-800 text-gray-400 hover:text-white border border-gray-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* 3-Column Inspection View */}
          <div className="flex-1 grid grid-cols-12 gap-0 overflow-hidden bg-[#090d16]">
            {/* COLUMN 1: Official Paper Document Preview Canvas */}
            <div className="col-span-6 border-r border-[#1e293b] p-6 overflow-y-auto flex justify-center bg-[#060911]">
              <div className="relative w-full max-w-[540px] min-h-[640px] bg-[#fcfcfd] text-gray-900 rounded-sm shadow-2xl p-8 border border-gray-300 font-serif leading-relaxed text-xs">
                {/* Visual Official Watermark/Header */}
                <div className="border-b-2 border-slate-800 pb-3 mb-4 text-center">
                  <div className="w-10 h-10 mx-auto mb-1 rounded-full border-2 border-slate-700 flex items-center justify-center font-bold text-[10px] text-slate-800">
                    GOVT
                  </div>
                  <h4 className="font-bold text-sm tracking-wider uppercase text-slate-900">
                    {selectedDocument.issuingAuthority}
                  </h4>
                  <p className="text-[10px] text-slate-600 font-sans tracking-wide uppercase">
                    Official Reference Record • {selectedDocument.referenceNo}
                  </p>
                </div>

                {/* Document Page Header */}
                <div className="mb-4">
                  <h5 className="font-bold text-xs text-slate-800 uppercase font-sans border-b border-gray-300 pb-1">
                    {currentPage.title}
                  </h5>
                </div>

                {/* Raw Document Body Text */}
                <pre className="font-mono text-[11px] text-slate-800 whitespace-pre-wrap leading-normal bg-slate-50 p-4 rounded border border-slate-200">
                  {currentPage.rawText}
                </pre>

                {/* Visual Highlight Bounding Boxes */}
                {currentPage.highlightBoxes?.map((box, idx) => {
                  const isHighlighted = activeHighlightId ? true : false;
                  return (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0.6 }}
                      animate={{ opacity: isHighlighted ? 1 : 0.85 }}
                      style={{
                        left: `${box.x}%`,
                        top: `${box.y}%`,
                        width: `${box.width}%`,
                        height: `${box.height}%`,
                        borderColor: box.color || '#3b82f6'
                      }}
                      className="absolute border-2 rounded bg-blue-500/10 pointer-events-none transition-all flex items-start justify-end p-0.5"
                    >
                      <span
                        style={{ backgroundColor: box.color || '#3b82f6' }}
                        className="text-[8px] font-sans font-bold text-white px-1 py-0.2 rounded opacity-90 shadow"
                      >
                        {box.label}
                      </span>
                    </motion.div>
                  );
                })}

                {/* Official Revenue Stamp / Seal Visual Placeholder */}
                <div className="absolute bottom-6 right-6 w-24 h-24 rounded-full border-2 border-dashed border-slate-400 opacity-60 flex flex-col items-center justify-center rotate-[-12deg] pointer-events-none text-slate-500 text-[8px] font-sans font-bold text-center p-1">
                  <span>SEAL & STAMP</span>
                  <span className="text-[7px]">GOVT OF TAMIL NADU</span>
                  <span className="text-[6px]">VERIFIED 2026</span>
                </div>
              </div>
            </div>

            {/* COLUMN 2: Extracted Evidence Fields */}
            <div className="col-span-3 border-r border-[#1e293b] p-5 overflow-y-auto bg-[#0d1322] space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-gray-800">
                <span className="text-xs font-bold text-gray-200 uppercase tracking-wider">
                  Extracted Evidence Fields
                </span>
                <span className="text-[10px] text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20 font-mono">
                  {currentPage.extractedFields.length} Fields
                </span>
              </div>

              <div className="space-y-3">
                {currentPage.extractedFields.map((field) => {
                  const isSelected = activeHighlightId === field.id;
                  return (
                    <div
                      key={field.id}
                      onClick={() => setActiveHighlightId(field.id)}
                      className={`p-3 rounded-xl border transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-blue-950/80 border-blue-400 text-white shadow-lg'
                          : 'bg-[#111726] border-[#1f293d] hover:bg-[#182238] text-gray-300'
                      }`}
                    >
                      <div className="flex items-center justify-between text-[10px] font-semibold text-gray-400 uppercase">
                        <span>{field.label}</span>
                        <span className="text-emerald-400 bg-emerald-500/10 px-1.5 py-0.2 rounded border border-emerald-500/20">
                          {field.confidence}% Confidence
                        </span>
                      </div>
                      <p className="text-sm font-bold text-white mt-1">{field.value}</p>
                      <div className="mt-2 pt-1.5 border-t border-gray-800 flex items-center justify-between text-[10px] text-gray-400">
                        <span>Source: Page {field.page}</span>
                        <span className="text-blue-400 flex items-center space-x-1">
                          <Eye className="w-3 h-3" />
                          <span>Highlight Box</span>
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* COLUMN 3: Source Provenance & OCR Confidence Metadata */}
            <div className="col-span-3 p-5 overflow-y-auto bg-[#0d1322] space-y-5">
              <div className="pb-2 border-b border-gray-800">
                <span className="text-xs font-bold text-gray-200 uppercase tracking-wider">
                  Source Metadata
                </span>
              </div>

              {/* Confidence Score Card */}
              <div className="bg-[#111726] border border-[#1f293d] rounded-xl p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-gray-400">OCR Confidence</span>
                  <span className="text-sm font-bold text-emerald-400 font-mono">
                    {selectedDocument.confidence}%
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-gray-800 overflow-hidden">
                  <div
                    style={{ width: `${selectedDocument.confidence}%` }}
                    className="h-full bg-gradient-to-r from-blue-500 to-emerald-400"
                  />
                </div>
                <p className="text-[10px] text-gray-400 leading-snug">
                  High-fidelity optical recognition verified against layout rules.
                </p>
              </div>

              {/* Document Metadata Details */}
              <div className="bg-[#111726] border border-[#1f293d] rounded-xl p-4 space-y-2.5 text-xs">
                <div className="flex justify-between py-1 border-b border-gray-800">
                  <span className="text-gray-400">Document Type</span>
                  <span className="font-semibold text-gray-200">{selectedDocument.type}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-gray-800">
                  <span className="text-gray-400">Language</span>
                  <span className="font-semibold text-gray-200">{selectedDocument.language}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-gray-800">
                  <span className="text-gray-400">Total Pages</span>
                  <span className="font-semibold text-gray-200">{selectedDocument.pages}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-gray-800">
                  <span className="text-gray-400">File Size</span>
                  <span className="font-semibold text-gray-200">{selectedDocument.fileSize}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-gray-800">
                  <span className="text-gray-400">Issue Date</span>
                  <span className="font-semibold text-gray-200">{selectedDocument.issueDate}</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-gray-400">Processing Status</span>
                  <span className="text-emerald-400 font-bold uppercase">{selectedDocument.status}</span>
                </div>
              </div>

              {/* Human In The Loop Safety Note */}
              <div className="p-3 bg-blue-950/20 border border-blue-500/20 rounded-xl text-[11px] text-blue-300 space-y-1">
                <p className="font-bold uppercase tracking-wider text-[10px] text-blue-400">
                  Auditability Guarantee
                </p>
                <p className="leading-snug text-blue-300/80">
                  LCCE provides source-backed findings. All extracted coordinates map strictly to source document locations.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
