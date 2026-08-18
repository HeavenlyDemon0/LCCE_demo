import React from 'react';
import { CaseProvider, useCaseContext } from './context/CaseContext';
import { Sidebar } from './components/layout/Sidebar';
import { TopBar } from './components/layout/TopBar';
import { DemoControls } from './components/common/DemoControls';
import { OverviewPage } from './pages/OverviewPage';
import { CasesPage } from './pages/CasesPage';
import { CaseIntelligencePage } from './pages/CaseIntelligencePage';
import { DocumentsPage } from './pages/DocumentsPage';
import { FindingsPage } from './pages/FindingsPage';
import { AuditTrailPage } from './pages/AuditTrailPage';
import { DocumentViewer } from './components/document/DocumentViewer';
import { AddDocumentModal } from './components/document/AddDocumentModal';
import { ProcessingPipelineModal } from './components/pipeline/ProcessingPipelineModal';

const AppContent: React.FC = () => {
  const { activeTab } = useCaseContext();

  const renderActiveTab = () => {
    switch (activeTab) {
      case 'overview':
        return <OverviewPage />;
      case 'cases':
        return <CasesPage />;
      case 'intelligence':
        return <CaseIntelligencePage />;
      case 'documents':
        return <DocumentsPage />;
      case 'findings':
        return <FindingsPage />;
      case 'audit':
        return <AuditTrailPage />;
      default:
        return <CaseIntelligencePage />;
    }
  };

  return (
    <div className="flex h-screen w-screen bg-[#090d16] text-gray-100 overflow-hidden font-sans select-none">
      {/* Persistent App Shell Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        <TopBar />
        <main className="flex-1 overflow-y-auto relative bg-[#090d16]">
          {renderActiveTab()}
        </main>
      </div>

      {/* Overlays & Drawers */}
      <DocumentViewer />
      <AddDocumentModal />
      <ProcessingPipelineModal />

      {/* Evaluator Presentation Demo Toolbar */}
      <DemoControls />
    </div>
  );
};

export function App() {
  return (
    <CaseProvider>
      <AppContent />
    </CaseProvider>
  );
}

export default App;
