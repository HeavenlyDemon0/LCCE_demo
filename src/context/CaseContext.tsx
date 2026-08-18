import React, { createContext, useContext, useState } from 'react';
import type { CaseData, Document, Finding, EntityNode, RelationshipEdge, AuditEvent } from '../types';
import { heroCaseData } from '../mock/heroCase';
import { demoAddableBankStatement, demoAddablePropertyRecord } from '../mock/documents';
import { allMockCases } from '../mock/casesList';

interface CaseContextType {
  currentCase: CaseData;
  allCases: CaseData[];
  selectedDocument: Document | null;
  selectedDocumentPage: number;
  highlightedFieldId: string | null;
  selectedNode: EntityNode | null;
  selectedEdge: RelationshipEdge | null;
  isDrawerOpen: boolean;
  isProcessing: boolean;
  processingStep: number;
  processingText: string;
  isAddDocModalOpen: boolean;
  isDocViewerOpen: boolean;
  bankStatementAdded: boolean;
  propertyRecordAdded: boolean;
  
  // Actions
  selectCase: (caseId: string) => void;
  openDocumentViewer: (doc: Document, page?: number, highlightFieldId?: string | null) => void;
  closeDocumentViewer: () => void;
  selectGraphNode: (node: EntityNode | null) => void;
  selectGraphEdge: (edge: RelationshipEdge | null) => void;
  closeDrawer: () => void;
  setIsAddDocModalOpen: (open: boolean) => void;
  
  // Demo Triggers
  addBankStatementDemo: () => void;
  addPropertyRecordDemo: () => void;
  resetDemo: () => void;
  
  // Officer Actions
  handleOfficerAction: (findingId: string, actionType: 'verify' | 'request_doc' | 'dismiss' | 'escalate') => void;
  
  // Navigation
  activeTab: string;
  setActiveTab: (tab: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

const CaseContext = createContext<CaseContextType | undefined>(undefined);

export const CaseProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentCase, setCurrentCase] = useState<CaseData>(heroCaseData);
  const [allCases, setAllCases] = useState<CaseData[]>(allMockCases);
  const [selectedDocument, setSelectedDocument] = useState<Document | null>(null);
  const [selectedDocumentPage, setSelectedDocumentPage] = useState<number>(1);
  const [highlightedFieldId, setHighlightedFieldId] = useState<string | null>(null);
  const [selectedNode, setSelectedNode] = useState<EntityNode | null>(null);
  const [selectedEdge, setSelectedEdge] = useState<RelationshipEdge | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState<boolean>(false);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [processingStep, setProcessingStep] = useState<number>(0);
  const [processingText, setProcessingText] = useState<string>('');
  const [isAddDocModalOpen, setIsAddDocModalOpen] = useState<boolean>(false);
  const [isDocViewerOpen, setIsDocViewerOpen] = useState<boolean>(false);
  const [bankStatementAdded, setBankStatementAdded] = useState<boolean>(false);
  const [propertyRecordAdded, setPropertyRecordAdded] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<string>('intelligence');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const selectCase = (caseId: string) => {
    const found = allCases.find((c) => c.id === caseId);
    if (found) {
      setCurrentCase(found);
    }
  };

  const openDocumentViewer = (doc: Document, page: number = 1, highlightFieldId: string | null = null) => {
    setSelectedDocument(doc);
    setSelectedDocumentPage(page);
    setHighlightedFieldId(highlightFieldId);
    setIsDocViewerOpen(true);
  };

  const closeDocumentViewer = () => {
    setIsDocViewerOpen(false);
  };

  const selectGraphNode = (node: EntityNode | null) => {
    setSelectedNode(node);
    setSelectedEdge(null);
    setIsDrawerOpen(!!node);
  };

  const selectGraphEdge = (edge: RelationshipEdge | null) => {
    setSelectedEdge(edge);
    setSelectedNode(null);
    setIsDrawerOpen(!!edge);
  };

  const closeDrawer = () => {
    setIsDrawerOpen(false);
    setSelectedNode(null);
    setSelectedEdge(null);
  };

  // Pipeline simulation step delay helper
  const runPipelineAnimation = async (onComplete: () => void) => {
    setIsProcessing(true);
    const steps = [
      'DOCUMENT RECEIVED',
      'READING DOCUMENT',
      'DETECTING LAYOUT',
      'EXTRACTING INFORMATION',
      'RESOLVING ENTITIES',
      'LINKING EVIDENCE',
      'UPDATING CASE STATE',
      'RE-EVALUATING COHERENCE'
    ];

    for (let i = 0; i < steps.length; i++) {
      setProcessingStep(i + 1);
      setProcessingText(steps[i]);
      await new Promise((res) => setTimeout(res, 380));
    }

    setIsProcessing(false);
    onComplete();
  };

  // DEMO 1: Add Bank Statement (Updates Case Coherence 91 -> 72 & Generates Signature Finding)
  const addBankStatementDemo = () => {
    if (bankStatementAdded) return;
    setIsAddDocModalOpen(false);

    runPipelineAnimation(() => {
      setBankStatementAdded(true);

      const newDocList = [...currentCase.documents, demoAddableBankStatement];

      const bankDocNode: EntityNode = {
        id: 'n-bank-doc',
        label: 'Bank Statement BS-991204',
        type: 'document',
        subtext: 'State Bank of India (3 Mo)',
        status: 'flagged',
        details: { Authority: 'SBI Chennai', Period: 'May - July 2026', 'Total Credits': '₹8,70,000' }
      };

      const bankCreditNode: EntityNode = {
        id: 'n-observed-credits',
        label: 'Observed Credits ₹8.7L',
        type: 'financial',
        subtext: 'Observed Bank Deposits',
        status: 'flagged',
        details: { 'Total Amount': '₹8,70,000', 'Source Page': 'Page 3', 'Monthly Average': '₹2,90,000', 'Pattern': 'High frequency incoming UPI' }
      };

      const newNodes = [...currentCase.nodes, bankDocNode, bankCreditNode];

      const newEdges: RelationshipEdge[] = [
        ...currentCase.edges,
        {
          id: 'e-bank-1',
          source: 'n-applicant',
          target: 'n-bank-doc',
          label: 'operates account',
          type: 'submitted',
          status: 'verified',
          documentSource: 'Bank Statement',
          documentPage: 1,
          confidence: 99.1
        },
        {
          id: 'e-bank-2',
          source: 'n-bank-doc',
          target: 'n-observed-credits',
          label: 'shows observed activity',
          type: 'shows',
          status: 'flagged',
          documentSource: 'Bank Statement',
          documentPage: 3,
          evidenceSnippet: 'Cumulative 3-month credits: ₹8,70,000',
          confidence: 96.5
        },
        {
          id: 'e-bank-conflict',
          source: 'n-observed-credits',
          target: 'n-declared-inc',
          label: 'unexplained variance (₹8.7L vs ₹4.2L)',
          type: 'conflicts',
          status: 'flagged',
          evidenceSnippet: 'Observed financial activity exceeds declared annual income profile',
          confidence: 89.0
        }
      ];

      const financialFinding: Finding = {
        id: 'find-gov-01',
        title: 'FINANCIAL COHERENCE REVIEW',
        severity: 'HIGH',
        status: 'OPEN',
        description: 'The observed financial activity is not fully explained by the declared financial profile and requires officer review.',
        evidenceSummary: {
          declared: 'Declared Annual Income: ₹4,20,000 (Application APP-98214)',
          certified: 'Certified Annual Income: ₹4,10,000 (Income Cert INC-88192)',
          observed: 'Observed Bank Credits: ₹8,70,000 in 3 months (Bank Statement BS-991204)'
        },
        recommendation: 'Verify whether the observed bank credits represent income, commercial sales, loan disbursements, family transfers, or non-taxable reimbursements.',
        modelConfidence: 89.0,
        evidenceCount: 3,
        relationshipsEvaluated: 8,
        unexplainedRelationships: 1,
        sources: [
          {
            documentId: 'doc-1',
            documentName: 'Government Assistance Application',
            page: 2,
            highlightLabel: 'Declared Income (₹4.2L)',
            snippet: 'Total Annual Household Income from all sources does not exceed ₹4,20,000.'
          },
          {
            documentId: 'doc-3',
            documentName: 'Income Certificate',
            page: 1,
            highlightLabel: 'Certified Income (₹4.1L)',
            snippet: 'Annual family income of ₹4,10,000/- for FY 2025-2026.'
          },
          {
            documentId: 'doc-5',
            documentName: 'Bank Statement',
            page: 3,
            highlightLabel: 'Observed Credits (₹8.7L)',
            snippet: 'Total Observed Credits: ₹8,70,000 (Rupees Eight Lakh Seventy Thousand Only).'
          }
        ],
        createdAt: 'Just now (14 Aug 2026)'
      };

      const updatedExpected = currentCase.expectedDocuments.map((exp) =>
        exp.id === 'exp-4' ? { ...exp, status: 'PRESENT' as const } : exp
      );

      const newAuditEvents: AuditEvent[] = [
        {
          id: `a-${Date.now()}-1`,
          timestamp: '2026-08-14 10:00:05',
          event: 'Document Uploaded',
          actor: 'Review Officer (Manual Ingestion)',
          source: 'BankStatement_02.pdf',
          details: 'State Bank of India 3-month statement ingested into case GOV-2026-04172',
          type: 'upload'
        },
        {
          id: `a-${Date.now()}-2`,
          timestamp: '2026-08-14 10:00:12',
          event: 'Extraction Completed',
          actor: 'LCCE Extraction Pipeline',
          source: 'BankStatement_02.pdf',
          details: 'Extracted Account Holder: Ravi Kumar, Observed Credits: ₹8.7L (94.8% confidence)',
          type: 'extraction'
        },
        {
          id: `a-${Date.now()}-3`,
          timestamp: '2026-08-14 10:00:20',
          event: 'Evidence Relationship Created',
          actor: 'LCCE Entity & Relationship Engine',
          source: 'BankStatement_02.pdf',
          details: 'Linked Bank Credits (₹8.7L) to Applicant (Ravi Kumar)',
          type: 'entity'
        },
        {
          id: `a-${Date.now()}-4`,
          timestamp: '2026-08-14 10:00:28',
          event: 'Case State Updated & Coherence Re-evaluated',
          actor: 'LCCE Coherence Engine',
          source: 'System Engine',
          details: 'Case Coherence updated from 91/100 to 72/100. Status shifted to REVIEW REQUIRED.',
          type: 'coherence'
        },
        {
          id: `a-${Date.now()}-5`,
          timestamp: '2026-08-14 10:00:30',
          event: 'Finding Generated',
          actor: 'LCCE Coherence Engine',
          source: 'System Engine',
          details: 'Generated High Severity Finding: FINANCIAL COHERENCE REVIEW',
          type: 'finding'
        },
        ...currentCase.auditTrail
      ];

      const updatedCase: CaseData = {
        ...currentCase,
        coherenceScore: 72,
        status: 'REVIEW REQUIRED',
        documents: newDocList,
        nodes: newNodes,
        edges: newEdges,
        findings: [financialFinding, ...currentCase.findings],
        expectedDocuments: updatedExpected,
        auditTrail: newAuditEvents,
        coherenceBreakdown: {
          identity: 94,
          financial: 62,
          relationships: 68,
          completeness: 100
        }
      };

      setCurrentCase(updatedCase);
      setAllCases((prev) =>
        prev.map((c) => (c.id === updatedCase.id ? updatedCase : c))
      );
    });
  };

  // DEMO 2: Add Property Record
  const addPropertyRecordDemo = () => {
    if (propertyRecordAdded) return;
    setIsAddDocModalOpen(false);

    runPipelineAnimation(() => {
      setPropertyRecordAdded(true);

      const newDocList = [...currentCase.documents, demoAddablePropertyRecord];

      const propDocNode: EntityNode = {
        id: 'n-prop-doc',
        label: 'Property Record PR-330192',
        type: 'document',
        subtext: 'Registration Dept Extract',
        status: 'verified',
        details: { Authority: 'Registration & Stamp Dept TN', DocumentNo: 'PR-330192', Year: '2024' }
      };

      const propValNode: EntityNode = {
        id: 'n-prop-val',
        label: 'Residential Property ₹42L',
        type: 'property',
        subtext: 'Tambaram Plot 18, Chennai',
        status: 'verified',
        details: { Location: 'Tambaram Sector 3', Valuation: '₹42,00,000', Encumbrance: 'NIL' }
      };

      const newNodes = [...currentCase.nodes, propDocNode, propValNode];

      const newEdges: RelationshipEdge[] = [
        ...currentCase.edges,
        {
          id: 'e-prop-1',
          source: 'n-applicant',
          target: 'n-prop-doc',
          label: 'holds registered deed',
          type: 'owns',
          status: 'verified',
          documentSource: 'Property Record',
          documentPage: 1,
          confidence: 99.2
        },
        {
          id: 'e-prop-2',
          source: 'n-prop-doc',
          target: 'n-prop-val',
          label: 'values asset at',
          type: 'shows',
          status: 'verified',
          documentSource: 'Property Record',
          documentPage: 1,
          evidenceSnippet: 'Guideline market value: ₹42,00,000',
          confidence: 96.8
        }
      ];

      const newAuditEvents: AuditEvent[] = [
        {
          id: `a-${Date.now()}-prop-1`,
          timestamp: '2026-08-14 11:30:05',
          event: 'Document Uploaded & Processed',
          actor: 'Review Officer (Manual Ingestion)',
          source: 'PropertyRecord_01.pdf',
          details: 'Property ownership record PR-330192 ingested into case GOV-2026-04172',
          type: 'upload'
        },
        {
          id: `a-${Date.now()}-prop-2`,
          timestamp: '2026-08-14 11:30:15',
          event: 'Living Case Picture Enriched',
          actor: 'LCCE Entity & Relationship Engine',
          source: 'PropertyRecord_01.pdf',
          details: 'Discovered and linked asset node: Residential Property (₹42L) owned by Ravi Kumar',
          type: 'entity'
        },
        ...currentCase.auditTrail
      ];

      const updatedCase: CaseData = {
        ...currentCase,
        documents: newDocList,
        nodes: newNodes,
        edges: newEdges,
        auditTrail: newAuditEvents
      };

      setCurrentCase(updatedCase);
      setAllCases((prev) =>
        prev.map((c) => (c.id === updatedCase.id ? updatedCase : c))
      );
    });
  };

  // Reset Demo
  const resetDemo = () => {
    setBankStatementAdded(false);
    setPropertyRecordAdded(false);
    setIsDocViewerOpen(false);
    setIsDrawerOpen(false);
    setSelectedNode(null);
    setSelectedEdge(null);
    setCurrentCase(heroCaseData);
    setAllCases(allMockCases);
  };

  // Officer Actions
  const handleOfficerAction = (findingId: string, actionType: 'verify' | 'request_doc' | 'dismiss' | 'escalate') => {
    let actionLabel = '';
    let newStatus: Finding['status'] = 'OPEN';

    switch (actionType) {
      case 'verify':
        actionLabel = 'Officer Marked Finding as Verified';
        newStatus = 'VERIFIED';
        break;
      case 'request_doc':
        actionLabel = 'Officer Requested Supporting Document from Applicant';
        newStatus = 'ACTION REQUESTED';
        break;
      case 'dismiss':
        actionLabel = 'Officer Dismissed Finding with Rationale';
        newStatus = 'DISMISSED';
        break;
      case 'escalate':
        actionLabel = 'Officer Escalated Case to Senior Supervisory Officer';
        newStatus = 'ESCALATED';
        break;
    }

    const updatedFindings = currentCase.findings.map((f) =>
      f.id === findingId ? { ...f, status: newStatus } : f
    );

    const actionAudit: AuditEvent = {
      id: `a-${Date.now()}-act`,
      timestamp: new Date().toLocaleString(),
      event: 'Officer Action Performed',
      actor: 'Review Officer (Case Desk 4)',
      source: `Finding ${findingId}`,
      details: `${actionLabel} on finding "${currentCase.findings.find(f => f.id === findingId)?.title}"`,
      type: 'action'
    };

    const updatedCase: CaseData = {
      ...currentCase,
      findings: updatedFindings,
      auditTrail: [actionAudit, ...currentCase.auditTrail]
    };

    setCurrentCase(updatedCase);
    setAllCases((prev) =>
      prev.map((c) => (c.id === updatedCase.id ? updatedCase : c))
    );
  };

  return (
    <CaseContext.Provider
      value={{
        currentCase,
        allCases,
        selectedDocument,
        selectedDocumentPage,
        highlightedFieldId,
        selectedNode,
        selectedEdge,
        isDrawerOpen,
        isProcessing,
        processingStep,
        processingText,
        isAddDocModalOpen,
        isDocViewerOpen,
        bankStatementAdded,
        propertyRecordAdded,
        selectCase,
        openDocumentViewer,
        closeDocumentViewer,
        selectGraphNode,
        selectGraphEdge,
        closeDrawer,
        setIsAddDocModalOpen,
        addBankStatementDemo,
        addPropertyRecordDemo,
        resetDemo,
        handleOfficerAction,
        activeTab,
        setActiveTab,
        searchQuery,
        setSearchQuery
      }}
    >
      {children}
    </CaseContext.Provider>
  );
};

export const useCaseContext = () => {
  const ctx = useContext(CaseContext);
  if (!ctx) {
    throw new Error('useCaseContext must be used within a CaseProvider');
  }
  return ctx;
};
