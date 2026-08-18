import React, { createContext, useContext, useState } from 'react';
import type {
  CaseData, Document, Finding, EntityNode, RelationshipEdge, AuditEvent,
  Hypothesis, NextEvidenceItem, EvidenceImpactData, EvidenceChainStep
} from '../types';
import { heroCaseData } from '../mock/heroCase';
import { demoAddableBankStatement, demoAddablePropertyRecord } from '../mock/documents';
import { allMockCases } from '../mock/casesList';

// ─── Mock Intelligence Engine (deterministic) ─────────────────────────────────

function generateReviewHypotheses(): Hypothesis[] {
  return [
    {
      id: 'hyp-a',
      label: 'Additional Undeclared Income',
      confidence: 'MEDIUM',
      description:
        'The observed bank credits may represent income from sources not declared in the application — such as freelance income, rental income, or secondary employment.',
      supportingEvidence: ['Bank credits ₹8.7L exceed declared ₹4.2L annual income'],
      conflictingEvidence: ['Income Certificate (Tahsildar) certifies ₹4.1L for the same period'],
      status: 'REQUIRES_VERIFICATION',
      requiredToVerify: 'Income Tax Return (ITR) for FY 2025-26 or a source-wise income declaration'
    },
    {
      id: 'hyp-b',
      label: 'Non-Income Transfers',
      confidence: 'MEDIUM',
      description:
        'Observed credits may include non-income transactions such as family transfers, reimbursements, loan disbursements, or passthrough payments — which would not constitute taxable income.',
      supportingEvidence: ['High-frequency UPI pattern observed in statement'],
      conflictingEvidence: [],
      status: 'PLAUSIBLE',
      requiredToVerify: 'Transaction-level descriptions or bank-issued categorization statement'
    },
    {
      id: 'hyp-c',
      label: 'Temporary or One-Time Transaction',
      confidence: 'LOW',
      description:
        "The elevated credit amount may reflect a one-time event — such as a property sale, insurance settlement, or inheritance — that is not representative of the applicant's recurring income.",
      supportingEvidence: [],
      conflictingEvidence: ['3-month statement shows consistent high-value credits, not a single spike'],
      status: 'REQUIRES_VERIFICATION',
      requiredToVerify: 'Passbook narrative for the 3-month period in question'
    }
  ];
}

function generateNextEvidence(): NextEvidenceItem[] {
  return [
    {
      id: 'ne-1',
      evidenceType: 'Transaction Descriptions / Supporting Financial Declaration',
      reason:
        'This evidence would help distinguish between income, transfers, reimbursements, loans, and other non-income credits, resolving the primary unexplained variance.',
      couldConfirm: 'Nature and source of the ₹8.7L in observed bank credits',
      uncertaintyReduction: 'HIGH',
      currentUncertainty: 'MEDIUM'
    },
    {
      id: 'ne-2',
      evidenceType: 'Income Tax Return (ITR) for FY 2025-26',
      reason:
        'ITR would provide the most authoritative declaration of income from all sources and can be cross-referenced against both the application and the bank statement.',
      couldConfirm: 'Total income from all sources under IT Act',
      uncertaintyReduction: 'HIGH',
      currentUncertainty: 'MEDIUM'
    }
  ];
}

function calculateEvidenceImpact(): EvidenceImpactData {
  return {
    beforeCoherence: 91,
    afterCoherence: 72,
    beforeFinancial: 92,
    afterFinancial: 61,
    beforeFindings: 0,
    afterFindings: 1,
    beforeRelationships: 5,
    afterRelationships: 8,
    affectedRelationships: [
      { source: 'Declared Income ₹4.2L', target: 'Observed Credits ₹8.7L', changeType: 'CREATED' },
      { source: 'Income Certificate', target: 'Bank Statement', changeType: 'CREATED' },
      { source: 'Applicant', target: 'Financial Profile', changeType: 'UPDATED' },
      { source: 'Bank Statement', target: 'Observed Credits ₹8.7L', changeType: 'CREATED' },
      { source: 'Applicant', target: 'Bank Statement', changeType: 'CREATED' }
    ],
    impactSummary:
      'Financial coherence decreased by 31 points. New evidence introduced an unexplained difference between the declared financial profile (₹4.2L) and observed account activity (₹8.7L in 3 months). This does not constitute a confirmed discrepancy — the nature of the bank credits requires officer verification.'
  };
}

function buildEvidenceChain(): EvidenceChainStep[] {
  return [
    {
      documentId: 'doc-1',
      documentName: 'Application APP-98214',
      value: 'Declared Income ₹4.2L / year',
      page: 2
    },
    {
      documentId: 'doc-3',
      documentName: 'Income Certificate INC-88192',
      value: 'Certified Income ₹4.1L / year',
      page: 1
    },
    {
      documentId: 'doc-5',
      documentName: 'Bank Statement BS-991204',
      value: 'Observed Credits ₹8.7L (3 months)',
      page: 3,
      isFlagged: true
    },
    {
      documentId: '',
      documentName: 'LCCE — Financial Coherence Review',
      value: 'Unexplained variance requires officer verification',
      page: 0,
      isTerminal: true
    }
  ];
}

// ─── Context Interface ────────────────────────────────────────────────────────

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
  showCaseStateUpdated: boolean;

  // Actions
  selectCase: (caseId: string) => void;
  openDocumentViewer: (doc: Document, page?: number, highlightFieldId?: string | null) => void;
  closeDocumentViewer: () => void;
  selectGraphNode: (node: EntityNode | null) => void;
  selectGraphEdge: (edge: RelationshipEdge | null) => void;
  closeDrawer: () => void;
  setIsAddDocModalOpen: (open: boolean) => void;
  hideCaseStateUpdated: () => void;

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
  const [showCaseStateUpdated, setShowCaseStateUpdated] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<string>('intelligence');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const selectCase = (caseId: string) => {
    const found = allCases.find((c) => c.id === caseId);
    if (found) {
      setCurrentCase(found);
      setActiveTab('intelligence');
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

  const hideCaseStateUpdated = () => setShowCaseStateUpdated(false);

  // ─── Pipeline Animation ────────────────────────────────────────────────────
  const runPipelineAnimation = async (onComplete: () => void) => {
    setIsProcessing(true);
    const steps = [
      'DOCUMENT RECEIVED',
      'LAYOUT ANALYSIS',
      'EVIDENCE EXTRACTION',
      'ENTITY RESOLUTION',
      'RELATIONSHIP DISCOVERY',
      'CASE STATE UPDATE',
      'COHERENCE RE-EVALUATION',
      'FINDINGS GENERATED'
    ];

    for (let i = 0; i < steps.length; i++) {
      setProcessingStep(i + 1);
      setProcessingText(steps[i]);
      await new Promise((res) => setTimeout(res, 400));
    }

    setIsProcessing(false);
    onComplete();
  };

  // ─── DEMO 1: Add Bank Statement ────────────────────────────────────────────
  const addBankStatementDemo = () => {
    if (bankStatementAdded) return;
    setIsAddDocModalOpen(false);

    runPipelineAnimation(() => {
      setBankStatementAdded(true);
      setShowCaseStateUpdated(true);

      const newDocList = [...currentCase.documents, demoAddableBankStatement];

      const bankDocNode: EntityNode = {
        id: 'n-bank-doc',
        label: 'Bank Statement BS-991204',
        type: 'document',
        subtext: 'State Bank of India (3 Mo)',
        status: 'flagged',
        details: { Authority: 'SBI Chennai', Period: 'May – Jul 2026', 'Total Credits': '₹8,70,000' }
      };

      const bankCreditNode: EntityNode = {
        id: 'n-observed-credits',
        label: 'Observed Credits ₹8.7L',
        type: 'financial',
        subtext: 'Observed Bank Deposits',
        status: 'flagged',
        details: {
          'Total Amount': '₹8,70,000',
          'Source Page': 'Page 3',
          'Monthly Average': '₹2,90,000',
          'Pattern': 'High-frequency incoming UPI'
        }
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
          confidence: 99.1,
          isNew: true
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
          confidence: 96.5,
          isNew: true
        },
        {
          id: 'e-bank-conflict',
          source: 'n-observed-credits',
          target: 'n-declared-inc',
          label: 'unexplained variance (₹8.7L vs ₹4.2L)',
          type: 'conflicts',
          status: 'flagged',
          evidenceSnippet: 'Observed financial activity exceeds declared annual income profile',
          confidence: 89.0,
          isNew: true
        }
      ];

      const financialFinding: Finding = {
        id: 'find-gov-01',
        title: 'FINANCIAL COHERENCE REVIEW',
        severity: 'HIGH',
        status: 'OPEN',
        description:
          'The observed financial activity is not fully explained by the declared financial profile and requires officer review.',
        evidenceSummary: {
          declared: 'Declared Annual Income: ₹4,20,000 (Application APP-98214)',
          certified: 'Certified Annual Income: ₹4,10,000 (Income Cert INC-88192)',
          observed: 'Observed Bank Credits: ₹8,70,000 in 3 months (Bank Statement BS-991204)'
        },
        recommendation:
          'Verify whether the observed bank credits represent income, commercial sales, loan disbursements, family transfers, or non-taxable reimbursements.',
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
        createdAt: '14 Aug 2026 — 10:00 AM',
        // NEW: intelligence engine outputs
        hypotheses: generateReviewHypotheses(),
        nextEvidence: generateNextEvidence(),
        evidenceImpact: calculateEvidenceImpact(),
        evidenceChain: buildEvidenceChain()
      };

      const updatedExpected = currentCase.expectedDocuments.map((exp) =>
        exp.id === 'exp-4' ? { ...exp, status: 'PRESENT' as const } : exp
      );

      const newAuditEvents: AuditEvent[] = [
        {
          id: `a-${Date.now()}-1`,
          timestamp: '2026-08-14 10:00:05',
          event: 'Document Received',
          actor: 'Review Officer (Manual Ingestion)',
          source: 'BankStatement_02.pdf',
          details: 'State Bank of India 3-month statement ingested into case GOV-2026-04172',
          type: 'upload'
        },
        {
          id: `a-${Date.now()}-2`,
          timestamp: '2026-08-14 10:00:08',
          event: 'Evidence Extracted',
          actor: 'LCCE Extraction Pipeline',
          source: 'BankStatement_02.pdf',
          details: 'Extracted Account Holder: Ravi Kumar | Observed Credits: ₹8.7L (96.5% confidence) | Period: May–Jul 2026',
          type: 'extraction'
        },
        {
          id: `a-${Date.now()}-3`,
          timestamp: '2026-08-14 10:00:14',
          event: 'Entity Resolved',
          actor: 'LCCE Entity & Relationship Engine',
          source: 'BankStatement_02.pdf',
          details: 'Linked Bank Statement (BS-991204) to Applicant entity "Ravi Kumar" (99.1% confidence)',
          type: 'entity'
        },
        {
          id: `a-${Date.now()}-4`,
          timestamp: '2026-08-14 10:00:20',
          event: '5 Evidence Relationships Discovered',
          actor: 'LCCE Relationship Engine',
          source: 'System',
          details: 'Created 3 new relationships; re-evaluated 2 existing relationships involving Declared Income and Income Certificate',
          type: 'entity'
        },
        {
          id: `a-${Date.now()}-5`,
          timestamp: '2026-08-14 10:00:28',
          event: 'Case State Updated — Coherence Re-evaluated',
          actor: 'LCCE Coherence Engine',
          source: 'System Engine',
          details: 'Coherence updated: 91 → 72 | Financial Consistency: 92 → 61 | Status: CONSISTENT → REVIEW REQUIRED',
          type: 'coherence'
        },
        {
          id: `a-${Date.now()}-6`,
          timestamp: '2026-08-14 10:00:30',
          event: 'Finding Generated',
          actor: 'LCCE Coherence Engine',
          source: 'System Engine',
          details: 'Generated HIGH severity finding: FINANCIAL COHERENCE REVIEW (89% confidence)',
          type: 'finding'
        },
        {
          id: `a-${Date.now()}-7`,
          timestamp: '2026-08-14 10:00:31',
          event: 'Review Hypotheses Generated',
          actor: 'LCCE Hypothesis Engine',
          source: 'System Engine',
          details: '3 review hypotheses generated for officer investigation: Additional Income | Non-Income Transfers | Temporary Transaction',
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
          financial: 61,
          relationships: 79,
          completeness: 100
        }
      };

      setCurrentCase(updatedCase);
      setAllCases((prev) => prev.map((c) => (c.id === updatedCase.id ? updatedCase : c)));
    });
  };

  // ─── DEMO 2: Add Property Record ──────────────────────────────────────────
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
          confidence: 99.2,
          isNew: true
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
          confidence: 96.8,
          isNew: true
        }
      ];

      const newAuditEvents: AuditEvent[] = [
        {
          id: `a-${Date.now()}-prop-1`,
          timestamp: '2026-08-14 11:30:05',
          event: 'Document Received & Processed',
          actor: 'Review Officer (Manual Ingestion)',
          source: 'PropertyRecord_01.pdf',
          details: 'Property ownership record PR-330192 ingested into case GOV-2026-04172',
          type: 'upload'
        },
        {
          id: `a-${Date.now()}-prop-2`,
          timestamp: '2026-08-14 11:30:15',
          event: 'Case Picture Enriched — 2 New Relationships',
          actor: 'LCCE Entity & Relationship Engine',
          source: 'PropertyRecord_01.pdf',
          details: 'Linked: Ravi Kumar → holds registered deed → Property PR-330192 (valued ₹42L, Tambaram)',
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
      setAllCases((prev) => prev.map((c) => (c.id === updatedCase.id ? updatedCase : c)));
    });
  };

  // ─── Reset Demo ────────────────────────────────────────────────────────────
  const resetDemo = () => {
    setBankStatementAdded(false);
    setPropertyRecordAdded(false);
    setIsDocViewerOpen(false);
    setIsDrawerOpen(false);
    setSelectedNode(null);
    setSelectedEdge(null);
    setShowCaseStateUpdated(false);
    setCurrentCase(heroCaseData);
    setAllCases(allMockCases);
    setActiveTab('intelligence');
  };

  // ─── Officer Actions ───────────────────────────────────────────────────────
  const handleOfficerAction = (findingId: string, actionType: 'verify' | 'request_doc' | 'dismiss' | 'escalate') => {
    let actionLabel = '';
    let newStatus: Finding['status'] = 'OPEN';

    switch (actionType) {
      case 'verify':
        actionLabel = 'Officer Marked Finding as Verified after manual evidence review';
        newStatus = 'VERIFIED';
        break;
      case 'request_doc':
        actionLabel = 'Officer Requested Supporting Financial Evidence from Applicant';
        newStatus = 'ACTION REQUESTED';
        break;
      case 'dismiss':
        actionLabel = 'Officer Dismissed Finding with documented rationale';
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
      timestamp: new Date().toLocaleString('en-IN', { hour12: false }),
      event: 'Officer Action Performed',
      actor: 'Review Officer (Case Desk 4)',
      source: `Finding ${findingId}`,
      details: `${actionLabel} — Finding: "${currentCase.findings.find((f) => f.id === findingId)?.title}"`,
      type: 'action'
    };

    const updatedCase: CaseData = {
      ...currentCase,
      findings: updatedFindings,
      auditTrail: [actionAudit, ...currentCase.auditTrail]
    };

    setCurrentCase(updatedCase);
    setAllCases((prev) => prev.map((c) => (c.id === updatedCase.id ? updatedCase : c)));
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
        showCaseStateUpdated,
        selectCase,
        openDocumentViewer,
        closeDocumentViewer,
        selectGraphNode,
        selectGraphEdge,
        closeDrawer,
        setIsAddDocModalOpen,
        hideCaseStateUpdated,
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
