import React from 'react';
import { FileText, Plus, ExternalLink, Eye } from 'lucide-react';
import { useCaseContext } from '../context/CaseContext';

export const DocumentsPage: React.FC = () => {
  const { currentCase, openDocumentViewer, setIsAddDocModalOpen } = useCaseContext();

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto pb-24">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-gray-100 uppercase tracking-wider">
            Evidence Documents Gallery
          </h1>
          <p className="text-xs text-gray-400 mt-1">
            Case <strong className="text-blue-400 font-mono">{currentCase.id}</strong> ({currentCase.applicantName}) • {currentCase.documents.length} Processed Documents
          </p>
        </div>

        <button
          onClick={() => setIsAddDocModalOpen(true)}
          className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition-all shadow-lg active:scale-95"
        >
          <Plus className="w-4 h-4" />
          <span>Ingest New Document</span>
        </button>
      </div>

      {/* Grid of Document Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {currentCase.documents.map((doc) => (
          <div
            key={doc.id}
            onClick={() => openDocumentViewer(doc)}
            className="bg-[#111726] border border-[#1f293d] hover:border-blue-500/60 rounded-2xl p-5 space-y-4 shadow-lg transition-all cursor-pointer group"
          >
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-xl bg-blue-600/20 text-blue-400 flex items-center justify-center border border-blue-500/30">
                <FileText className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 uppercase">
                {doc.status}
              </span>
            </div>

            <div>
              <h3 className="text-base font-bold text-white group-hover:text-blue-300 transition-colors">
                {doc.name}
              </h3>
              <p className="text-xs font-mono text-gray-400 mt-0.5">Ref: {doc.referenceNo}</p>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs bg-[#090d16] p-3 rounded-xl border border-gray-800">
              <div>
                <span className="text-[10px] text-gray-500 uppercase font-semibold block">Type</span>
                <span className="font-semibold text-gray-200 block truncate">{doc.type}</span>
              </div>
              <div>
                <span className="text-[10px] text-gray-500 uppercase font-semibold block">Language</span>
                <span className="font-semibold text-gray-200 block">{doc.language}</span>
              </div>
              <div className="mt-2 pt-1 border-t border-gray-800">
                <span className="text-[10px] text-gray-500 uppercase font-semibold block">Pages</span>
                <span className="font-semibold text-gray-200 block">{doc.pages} Pages</span>
              </div>
              <div className="mt-2 pt-1 border-t border-gray-800">
                <span className="text-[10px] text-gray-500 uppercase font-semibold block">OCR Confidence</span>
                <span className="font-mono font-bold text-emerald-400 block">{doc.confidence}%</span>
              </div>
            </div>

            <div className="pt-2 flex items-center justify-between text-xs text-blue-400 font-semibold">
              <span className="flex items-center space-x-1">
                <Eye className="w-3.5 h-3.5" />
                <span>Inspect Document Canvas</span>
              </span>
              <ExternalLink className="w-3.5 h-3.5" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
