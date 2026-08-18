import React from 'react';
import { motion } from 'framer-motion';
import { Network, User, FileText, IndianRupee, Home, MapPin, AlertTriangle, Info, Sparkles } from 'lucide-react';
import { useCaseContext } from '../../context/CaseContext';
import type { EntityNode } from '../../types';

export const LivingCasePicture: React.FC = () => {
  const { currentCase, selectGraphNode, selectGraphEdge, selectedNode, selectedEdge } = useCaseContext();

  const getNodeCoordinates = (nodeId: string): { x: number; y: number } => {
    switch (nodeId) {
      case 'n-applicant':
        return { x: 380, y: 220 };
      case 'n-app-doc':
        return { x: 140, y: 110 };
      case 'n-inc-doc':
        return { x: 140, y: 310 };
      case 'n-id-doc':
        return { x: 380, y: 70 };
      case 'n-declared-inc':
        return { x: 620, y: 110 };
      case 'n-certified-inc':
        return { x: 620, y: 310 };
      case 'n-address':
        return { x: 620, y: 70 };
      case 'n-bank-doc':
        return { x: 140, y: 440 };
      case 'n-observed-credits':
        return { x: 620, y: 440 };
      case 'n-prop-doc':
        return { x: 380, y: 460 };
      case 'n-prop-val':
        return { x: 620, y: 550 };
      default:
        return { x: 380, y: 220 };
    }
  };

  const getNodeIcon = (type: EntityNode['type']) => {
    switch (type) {
      case 'citizen':
        return User;
      case 'document':
        return FileText;
      case 'financial':
        return IndianRupee;
      case 'property':
        return Home;
      case 'attribute':
        return MapPin;
      default:
        return Info;
    }
  };

  return (
    <div className="relative w-full bg-[#0d1322] border border-[#1e293b] rounded-xl p-5 overflow-hidden shadow-inner select-none min-h-[580px] flex flex-col justify-between">
      {/* Graph Header */}
      <div className="flex items-center justify-between pb-3 border-b border-[#1e293b] z-10">
        <div>
          <div className="flex items-center space-x-2">
            <Network className="w-5 h-5 text-blue-400" />
            <h2 className="text-sm font-bold text-gray-100 uppercase tracking-wider">
              Living Case Picture
            </h2>
            <span className="text-[10px] bg-blue-500/20 text-blue-300 px-2 py-0.5 rounded border border-blue-500/30 font-mono font-semibold">
              DYNAMIC GRAPH ENGINE
            </span>
          </div>
          <p className="text-xs text-gray-400 mt-0.5">
            A continuously updated representation of entities, facts, and evidence relationships.
          </p>
        </div>

        {/* Legend */}
        <div className="flex items-center space-x-4 text-[11px] bg-gray-900/80 px-3 py-1.5 rounded-lg border border-gray-800">
          <div className="flex items-center space-x-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-500"></span>
            <span className="text-gray-300 font-medium">Entity</span>
          </div>
          <div className="flex items-center space-x-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-indigo-500"></span>
            <span className="text-gray-300 font-medium">Document</span>
          </div>
          <div className="flex items-center space-x-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
            <span className="text-gray-300 font-medium">Verified Fact</span>
          </div>
          <div className="flex items-center space-x-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-pulse"></span>
            <span className="text-rose-300 font-semibold">Conflict Relationship</span>
          </div>
        </div>
      </div>

      {/* SVG Canvas & Node Overlay */}
      <div className="relative flex-1 w-full my-4 min-h-[480px]">
        <div
          className="absolute inset-0 opacity-15 pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(#3b82f6 1px, transparent 1px)`,
            backgroundSize: '24px 24px'
          }}
        />

        {/* SVG Relationship Edge Lines */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
          <defs>
            <marker id="arrow-normal" viewBox="0 0 10 10" refX="24" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="#3b82f6" />
            </marker>
            <marker id="arrow-flagged" viewBox="0 0 10 10" refX="24" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="#ef4444" />
            </marker>
          </defs>

          {currentCase.edges.map((edge) => {
            const srcPos = getNodeCoordinates(edge.source);
            const tgtPos = getNodeCoordinates(edge.target);
            const isFlagged = edge.status === 'flagged';
            const isSelected = selectedEdge?.id === edge.id;

            return (
              <g key={edge.id} className="pointer-events-auto cursor-pointer" onClick={() => selectGraphEdge(edge)}>
                <line
                  x1={srcPos.x}
                  y1={srcPos.y}
                  x2={tgtPos.x}
                  y2={tgtPos.y}
                  stroke={isFlagged ? '#ef4444' : isSelected ? '#60a5fa' : '#334155'}
                  strokeWidth={isFlagged ? 3 : isSelected ? 2.5 : 1.5}
                  strokeDasharray={isFlagged ? '6 4' : 'none'}
                  markerEnd={isFlagged ? 'url(#arrow-flagged)' : 'url(#arrow-normal)'}
                  className={isFlagged ? 'animate-pulse' : ''}
                />
                <foreignObject
                  x={(srcPos.x + tgtPos.x) / 2 - 60}
                  y={(srcPos.y + tgtPos.y) / 2 - 12}
                  width="120"
                  height="26"
                >
                  <div
                    className={`text-[9px] font-bold text-center px-1.5 py-0.5 rounded border truncate transition-all shadow-sm ${
                      isFlagged
                        ? 'bg-rose-950/90 text-rose-300 border-rose-600/80 hover:bg-rose-900'
                        : isSelected
                        ? 'bg-blue-900/90 text-blue-200 border-blue-400'
                        : 'bg-gray-900/90 text-gray-400 border-gray-800 hover:text-gray-200'
                    }`}
                  >
                    {edge.label}
                  </div>
                </foreignObject>
              </g>
            );
          })}
        </svg>

        {/* Interactive Node Cards */}
        <div className="absolute inset-0 pointer-events-none">
          {currentCase.nodes.map((node) => {
            const pos = getNodeCoordinates(node.id);
            const Icon = getNodeIcon(node.type);
            const isFlagged = node.status === 'flagged';
            const isSelected = selectedNode?.id === node.id;
            const isApplicant = node.id === 'n-applicant';

            return (
              <motion.div
                key={node.id}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.3 }}
                style={{ left: pos.x - 75, top: pos.y - 32 }}
                onClick={() => selectGraphNode(node)}
                className={`absolute w-[150px] p-2.5 rounded-xl border pointer-events-auto cursor-pointer transition-all duration-200 shadow-lg ${
                  isApplicant
                    ? 'bg-gradient-to-br from-blue-900/90 to-indigo-950/90 border-blue-500/80 shadow-blue-950/50 ring-2 ring-blue-500/40'
                    : isFlagged
                    ? 'bg-rose-950/80 border-rose-600 text-rose-100 shadow-rose-950/50 flag-node'
                    : isSelected
                    ? 'bg-blue-950/90 border-blue-400 text-white ring-2 ring-blue-400/40'
                    : 'bg-[#111726]/95 hover:bg-[#182238] border-[#1f293d] text-gray-200 hover:border-gray-600'
                }`}
              >
                <div className="flex items-center space-x-2">
                  <div
                    className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                      isApplicant
                        ? 'bg-blue-500 text-white'
                        : isFlagged
                        ? 'bg-rose-600 text-white'
                        : node.type === 'document'
                        ? 'bg-indigo-600/30 text-indigo-300'
                        : 'bg-emerald-600/30 text-emerald-300'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="overflow-hidden">
                    <p className="text-[11px] font-bold truncate leading-tight">{node.label}</p>
                    <p className="text-[9px] text-gray-400 truncate mt-0.5">{node.subtext}</p>
                  </div>
                </div>

                {node.status === 'flagged' && (
                  <div className="mt-1.5 flex items-center justify-between pt-1 border-t border-rose-800/60 text-[9px] font-semibold text-rose-300">
                    <span className="flex items-center space-x-1">
                      <AlertTriangle className="w-3 h-3 text-rose-400" />
                      <span>FLAGGED</span>
                    </span>
                    <span>REVIEW</span>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Graph Footer Bar */}
      <div className="pt-2 border-t border-[#1e293b] flex items-center justify-between text-xs text-gray-400">
        <span className="flex items-center space-x-1.5">
          <Sparkles className="w-3.5 h-3.5 text-blue-400" />
          <span>Click any node or relationship line to inspect supporting source evidence.</span>
        </span>
        <span className="font-mono text-[11px] text-gray-500">
          Nodes: {currentCase.nodes.length} | Relationships: {currentCase.edges.length}
        </span>
      </div>
    </div>
  );
};
