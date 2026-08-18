import React from 'react';
import { ShieldCheck, Clock } from 'lucide-react';
import { useCaseContext } from '../context/CaseContext';

export const AuditTrailPage: React.FC = () => {
  const { currentCase } = useCaseContext();

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto pb-24">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-gray-100 uppercase tracking-wider">
            System Audit Trail
          </h1>
          <p className="text-xs text-gray-400 mt-1">
            Immutable, timestamped audit log of all document extractions, entity resolutions, coherence updates, and officer actions for case <strong className="text-blue-400 font-mono">{currentCase.id}</strong>.
          </p>
        </div>

        <div className="flex items-center space-x-2 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1.5 rounded-xl text-xs font-mono text-emerald-400">
          <ShieldCheck className="w-4 h-4" />
          <span>PROVENANCE LOG VERIFIED</span>
        </div>
      </div>

      {/* Audit Log Table */}
      <div className="bg-[#111726] border border-[#1f293d] rounded-2xl overflow-hidden shadow-xl">
        <table className="w-full text-left text-xs text-gray-300">
          <thead className="bg-[#090d16] text-[10px] uppercase font-bold text-gray-400 border-b border-gray-800">
            <tr>
              <th className="py-3.5 px-5">Timestamp</th>
              <th className="py-3.5 px-5">Event</th>
              <th className="py-3.5 px-5">Actor / Module</th>
              <th className="py-3.5 px-5">Source Artifact</th>
              <th className="py-3.5 px-5">Audit Details</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-800/60 font-sans">
            {currentCase.auditTrail.map((ev) => (
              <tr key={ev.id} className="hover:bg-[#182238] transition-all">
                <td className="py-3.5 px-5 font-mono text-gray-400 whitespace-nowrap">
                  <div className="flex items-center space-x-1.5">
                    <Clock className="w-3.5 h-3.5 text-gray-500" />
                    <span>{ev.timestamp}</span>
                  </div>
                </td>
                <td className="py-3.5 px-5 font-bold text-white whitespace-nowrap">
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-bold border uppercase ${
                      ev.type === 'action'
                        ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                        : ev.type === 'finding'
                        ? 'bg-rose-500/20 text-rose-300 border-rose-500/40'
                        : ev.type === 'coherence'
                        ? 'bg-blue-500/20 text-blue-300 border-blue-500/40'
                        : 'bg-gray-800 text-gray-300 border-gray-700'
                    }`}
                  >
                    {ev.event}
                  </span>
                </td>
                <td className="py-3.5 px-5 text-gray-300 font-semibold">{ev.actor}</td>
                <td className="py-3.5 px-5 font-mono text-blue-300">{ev.source}</td>
                <td className="py-3.5 px-5 text-gray-300 leading-relaxed">{ev.details}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
