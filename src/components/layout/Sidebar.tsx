import React from 'react';
import { LayoutDashboard, FolderGit2, FileText, Network, AlertTriangle, ShieldCheck, Activity } from 'lucide-react';
import { useCaseContext } from '../../context/CaseContext';

interface NavItem {
  id: string;
  label: string;
  icon: React.ElementType;
  badge?: number | string;
}

export const Sidebar: React.FC = () => {
  const { activeTab, setActiveTab, currentCase } = useCaseContext();

  const openFindingsCount = currentCase.findings.filter((f) => f.status === 'OPEN').length;

  const navItems: NavItem[] = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'cases', label: 'Cases', icon: FolderGit2, badge: '128' },
    { id: 'intelligence', label: 'Case Intelligence', icon: Network, badge: 'HERO' },
    { id: 'documents', label: 'Documents', icon: FileText, badge: currentCase.documents.length },
    { id: 'findings', label: 'Findings', icon: AlertTriangle, badge: openFindingsCount > 0 ? openFindingsCount : undefined },
    { id: 'audit', label: 'Audit Trail', icon: ShieldCheck }
  ];

  return (
    <aside className="w-64 bg-[#0d1322] border-r border-[#1e293b] flex flex-col justify-between h-screen sticky top-0 select-none z-30">
      {/* Top Header & Branding */}
      <div>
        <div className="p-5 border-b border-[#1e293b] bg-[#090d16]/50">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center shadow-lg shadow-blue-900/30">
              <Network className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <span className="font-bold text-lg tracking-wider text-white">LCCE</span>
                <span className="text-[10px] uppercase font-semibold px-1.5 py-0.5 rounded bg-blue-500/20 text-blue-400 border border-blue-500/30">
                  v2.6
                </span>
              </div>
              <p className="text-[10px] text-gray-400 font-medium tracking-wide uppercase">
                Latent Case Coherence Engine
              </p>
            </div>
          </div>
          <div className="mt-3 pt-2.5 border-t border-gray-800/80">
            <p className="text-[11px] italic text-blue-300/80 leading-snug">
              "Understand the case, not just the documents."
            </p>
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="p-3 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-medium transition-all ${
                  isActive
                    ? 'bg-blue-600/20 text-blue-300 border border-blue-500/40 shadow-sm'
                    : 'text-gray-400 hover:text-gray-200 hover:bg-gray-800/50 border border-transparent'
                }`}
              >
                <div className="flex items-center space-x-2.5">
                  <Icon className={`w-4 h-4 ${isActive ? 'text-blue-400' : 'text-gray-400'}`} />
                  <span>{item.label}</span>
                </div>
                {item.badge !== undefined && (
                  <span
                    className={`px-1.5 py-0.5 text-[10px] font-bold rounded-full ${
                      item.badge === 'HERO'
                        ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/40'
                        : typeof item.badge === 'number' && item.badge > 0 && item.id === 'findings'
                        ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30 animate-pulse'
                        : 'bg-gray-800 text-gray-400'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Engine & Officer Status */}
      <div className="p-3 border-t border-[#1e293b] space-y-3 bg-[#090d16]/30">
        {/* System Status Block */}
        <div className="p-2.5 rounded-lg bg-[#111827] border border-[#1f293d]">
          <div className="flex items-center justify-between text-[10px] font-semibold tracking-wider text-gray-400 uppercase">
            <span>System Status</span>
            <Activity className="w-3 h-3 text-emerald-400" />
          </div>
          <div className="mt-2 space-y-1.5 text-[11px]">
            <div className="flex items-center justify-between">
              <span className="text-gray-400">Intelligence Engine</span>
              <span className="flex items-center space-x-1 text-emerald-400 font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
                <span>ONLINE</span>
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-400">Evidence Index</span>
              <span className="text-blue-400 font-medium">READY</span>
            </div>
          </div>
          <div className="mt-2 pt-2 border-t border-gray-800 flex items-center justify-between">
            <span className="text-[10px] text-gray-500 uppercase font-semibold">Environment</span>
            <span className="text-[10px] font-bold text-amber-400 bg-amber-400/10 px-1.5 py-0.5 rounded border border-amber-400/20">
              DEMO MODE
            </span>
          </div>
        </div>

        {/* Officer Profile */}
        <div className="flex items-center space-x-3 p-2 rounded-lg bg-gray-900/60 border border-gray-800/80">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-slate-700 to-slate-600 flex items-center justify-center font-bold text-xs text-blue-200 border border-gray-600">
            RO
          </div>
          <div className="overflow-hidden">
            <p className="text-xs font-semibold text-gray-200 truncate">Review Officer</p>
            <p className="text-[10px] text-gray-400 truncate">Case Processing Desk 4</p>
          </div>
        </div>
      </div>
    </aside>
  );
};
