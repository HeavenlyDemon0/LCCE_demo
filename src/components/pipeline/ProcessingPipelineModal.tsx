import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu, CheckCircle2, Loader2 } from 'lucide-react';
import { useCaseContext } from '../../context/CaseContext';

export const ProcessingPipelineModal: React.FC = () => {
  const { isProcessing, processingStep, processingText } = useCaseContext();

  if (!isProcessing) return null;

  const stepsList = [
    'DOCUMENT RECEIVED',
    'LAYOUT ANALYSIS',
    'EVIDENCE EXTRACTION',
    'ENTITY RESOLUTION',
    'RELATIONSHIP DISCOVERY',
    'CASE STATE UPDATE',
    'COHERENCE RE-EVALUATION',
    'FINDINGS GENERATED'
  ];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-hidden flex items-center justify-center bg-black/80 backdrop-blur-md p-6">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="w-full max-w-md bg-[#0d1322] border border-[#2e3b52] rounded-2xl shadow-2xl overflow-hidden p-6 space-y-6 text-center"
        >
          <div className="w-14 h-14 mx-auto rounded-2xl bg-blue-600/20 border border-blue-500/40 text-blue-400 flex items-center justify-center pulse-node">
            <Cpu className="w-7 h-7 animate-pulse" />
          </div>

          <div>
            <h3 className="text-lg font-bold text-gray-100 uppercase tracking-wider">
              LCCE Intelligence Engine Processing
            </h3>
            <p className="text-xs text-blue-400 mt-1 font-mono font-semibold">
              {processingText || 'Processing Case Intelligence...'}
            </p>
          </div>

          {/* Progress Bar */}
          <div className="w-full h-2 rounded-full bg-gray-800 overflow-hidden border border-gray-700">
            <motion.div
              initial={{ width: '0%' }}
              animate={{ width: `${(processingStep / stepsList.length) * 100}%` }}
              transition={{ ease: 'easeOut', duration: 0.3 }}
              className="h-full bg-gradient-to-r from-blue-600 via-indigo-500 to-emerald-400"
            />
          </div>

          {/* Step Sequence List */}
          <div className="space-y-2 text-left bg-[#111726] border border-[#1f293d] rounded-xl p-4 text-xs">
            {stepsList.map((step, idx) => {
              const isDone = idx + 1 < processingStep;
              const isCurrent = idx + 1 === processingStep;
              return (
                <div
                  key={step}
                  className={`flex items-center justify-between py-1 transition-all ${
                    isCurrent
                      ? 'text-blue-300 font-bold'
                      : isDone
                      ? 'text-emerald-400 font-medium opacity-80'
                      : 'text-gray-600 opacity-40'
                  }`}
                >
                  <div className="flex items-center space-x-2.5">
                    {isDone ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    ) : isCurrent ? (
                      <Loader2 className="w-4 h-4 text-blue-400 animate-spin" />
                    ) : (
                      <div className="w-4 h-4 rounded-full border border-gray-700 flex items-center justify-center text-[9px] text-gray-600 font-mono">
                        {idx + 1}
                      </div>
                    )}
                    <span>{step}</span>
                  </div>
                  {isDone && <span className="text-[10px] text-emerald-400 font-mono">DONE</span>}
                  {isCurrent && <span className="text-[10px] text-blue-400 font-mono animate-pulse">RUNNING</span>}
                </div>
              );
            })}
          </div>

          <p className="text-[10px] text-gray-500 italic">
            "Every document changes the system's understanding of the case."
          </p>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
