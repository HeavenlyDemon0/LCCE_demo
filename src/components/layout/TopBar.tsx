import React from 'react';
import { Search, Bell, Plus, ShieldCheck, ChevronRight } from 'lucide-react';
import { useCaseContext } from '../../context/CaseContext';

export const TopBar: React.FC = () => {
  const {
    activeTab,
    currentCase,
    setIsAddDocModalOpen,
    searchQuery,
    setSearchQuery,
    bankStatementAdded,
    propertyRecordAdded
  } = useCaseContext();

  const getBreadcrumbTitle = () => {
    switch (activeTab) {
      case 'overview':
        return 'Overview Dashboard';
      case 'cases':
        return 'Case Repository';
      case 'intelligence':
        return 'Latent Case Coherence Engine';
      case 'documents':
        return 'Evidence & Documents';
      case 'findings':
        return 'Findings Center';
      case 'audit':
        return 'System Audit Trail';
      default:
        return 'Case Intelligence';
    }
  };

  return (
    <header className="h-16 bg-[#0d1322]/90 backdrop-blur-md border-b border-[#1e293b] px-6 flex items-center justify-between sticky top-0 z-20">
      {/* Breadcrumb & Current Context */}
      <div className="flex items-center space-x-3">
        <span className="text-xs font-semibold uppercase tracking-wider text-blue-400/90">
          Workstation
        </span>
        <ChevronRight className="w-3.5 h-3.5 text-gray-600" />
        <span className="text-sm font-semibold text-gray-200">{getBreadcrumbTitle()}</span>
        <ChevronRight className="w-3.5 h-3.5 text-gray-600" />
        <div className="flex items-center space-x-2 bg-gray-900/80 px-2.5 py-1 rounded-md border border-gray-800">
          <span className="text-[11px] font-mono text-blue-300 font-semibold">{currentCase.id}</span>
          <span className="text-[11px] text-gray-400 font-medium truncate max-w-[120px]">
            ({currentCase.applicantName})
          </span>
        </div>
      </div>

      {/* Right Controls & Actions */}
      <div className="flex items-center space-x-4">
        {/* Global Search Bar */}
        <div className="relative">
          <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search cases, docs, findings..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-64 bg-[#111827] border border-[#1f293d] rounded-lg pl-9 pr-3 py-1.5 text-xs text-gray-200 placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
          />
        </div>

        {/* Demo Notification Indicator */}
        <div className="relative">
          <button className="p-2 rounded-lg bg-gray-900/80 text-gray-400 hover:text-gray-200 border border-gray-800 relative">
            <Bell className="w-4 h-4" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-blue-500 animate-ping"></span>
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-blue-500"></span>
          </button>
        </div>

        {/* Human-In-The-Loop Safety Badge */}
        <div className="hidden lg:flex items-center space-x-1.5 px-2.5 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-md text-[11px] font-medium text-emerald-400">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>HUMAN-IN-THE-LOOP</span>
        </div>

        {/* Primary "+ ADD DOCUMENT" CTA */}
        <button
          onClick={() => setIsAddDocModalOpen(true)}
          className="flex items-center space-x-2 px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition-all shadow-md shadow-blue-900/40 border border-blue-400/30 active:scale-95"
        >
          <Plus className="w-4 h-4" />
          <span>ADD DOCUMENT</span>
          {(!bankStatementAdded || !propertyRecordAdded) && (
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span>
          )}
        </button>
      </div>
    </header>
  );
};
