export type CaseStatus = 'VERIFIED' | 'REVIEW REQUIRED' | 'CONFLICT' | 'INCOMPLETE' | 'PROCESSING';

export type FindingSeverity = 'HIGH' | 'MEDIUM' | 'LOW';
export type FindingStatus = 'OPEN' | 'ACTION REQUESTED' | 'VERIFIED' | 'DISMISSED' | 'ESCALATED';
export type HypothesisConfidence = 'HIGH' | 'MEDIUM' | 'LOW';

export interface Document {
  id: string;
  name: string;
  type: string;
  language: 'English' | 'Hindi' | 'Tamil';
  pages: number;
  confidence: number;
  status: 'PROCESSED' | 'PROCESSING' | 'FLAGGED' | 'PENDING';
  uploadedAt: string;
  fileSize: string;
  referenceNo: string;
  issuingAuthority: string;
  issueDate: string;
  contentPages: DocumentPage[];
}

export interface ExtractedField {
  id: string;
  key: string;
  label: string;
  value: string;
  confidence: number;
  page: number;
  boundingBox?: { x: number; y: number; width: number; height: number }; // percentage based
}

export interface DocumentPage {
  pageNumber: number;
  title: string;
  extractedFields: ExtractedField[];
  rawText: string;
  highlightBoxes?: { label: string; x: number; y: number; width: number; height: number; color?: string }[];
}

export interface EntityNode {
  id: string;
  label: string;
  type: 'citizen' | 'document' | 'financial' | 'property' | 'identity' | 'attribute';
  subtext?: string;
  status?: 'verified' | 'flagged' | 'normal';
  details?: Record<string, string>;
  x?: number;
  y?: number;
}

export interface RelationshipEdge {
  id: string;
  source: string;
  target: string;
  label: string;
  type: 'submitted' | 'declares' | 'verifies' | 'shows' | 'owns' | 'conflicts';
  status: 'normal' | 'flagged' | 'verified';
  documentSource?: string;
  documentPage?: number;
  evidenceSnippet?: string;
  confidence?: number;
  isNew?: boolean; // highlight newly added relationships post-evidence
}

// ─── NEW: Hypothesis Model ────────────────────────────────────────────────────
export interface Hypothesis {
  id: string;
  label: string;       // e.g. "Additional Undeclared Income"
  confidence: HypothesisConfidence;
  description: string;
  supportingEvidence: string[];
  conflictingEvidence: string[];
  status: 'REQUIRES_VERIFICATION' | 'UNLIKELY' | 'PLAUSIBLE';
  requiredToVerify?: string;
}

// ─── NEW: Next Evidence Recommendation ───────────────────────────────────────
export interface NextEvidenceItem {
  id: string;
  evidenceType: string;        // e.g. "Transaction Descriptions / ITR"
  reason: string;
  couldConfirm: string;
  uncertaintyReduction: 'HIGH' | 'MEDIUM' | 'LOW';
  currentUncertainty: 'HIGH' | 'MEDIUM' | 'LOW';
}

// ─── NEW: Evidence Impact Data ─────────────────────────────────────────────
export interface EvidenceImpactData {
  beforeCoherence: number;
  afterCoherence: number;
  beforeFinancial: number;
  afterFinancial: number;
  beforeFindings: number;
  afterFindings: number;
  beforeRelationships: number;
  afterRelationships: number;
  affectedRelationships: {
    source: string;
    target: string;
    changeType: 'DEGRADED' | 'CREATED' | 'UPDATED';
  }[];
  impactSummary: string;
}

// ─── NEW: Evidence Chain Step ─────────────────────────────────────────────
export interface EvidenceChainStep {
  documentId: string;
  documentName: string;
  value: string;
  page: number;
  isFlagged?: boolean;
  isTerminal?: boolean; // the finding node
}

export interface Finding {
  id: string;
  title: string;
  severity: FindingSeverity;
  status: FindingStatus;
  description: string;
  evidenceSummary: {
    declared: string;
    certified: string;
    observed: string;
  };
  recommendation: string;
  modelConfidence: number;
  evidenceCount: number;
  relationshipsEvaluated: number;
  unexplainedRelationships: number;
  sources: {
    documentId: string;
    documentName: string;
    page: number;
    highlightLabel: string;
    snippet: string;
  }[];
  createdAt: string;
  // NEW optional fields
  hypotheses?: Hypothesis[];
  nextEvidence?: NextEvidenceItem[];
  evidenceImpact?: EvidenceImpactData;
  evidenceChain?: EvidenceChainStep[];
}

export interface ExpectedDocument {
  id: string;
  name: string;
  type: string;
  isRequired: boolean;
  status: 'PRESENT' | 'NOT OBSERVED' | 'PENDING';
  observedInSimilarCasesPercent?: number;
  confidence?: 'HIGH' | 'MEDIUM' | 'LOW';
  recommendation?: string;
}

export interface AuditEvent {
  id: string;
  timestamp: string;
  event: string;
  actor: string;
  source: string;
  details: string;
  confidence?: number;
  type: 'upload' | 'extraction' | 'entity' | 'finding' | 'action' | 'coherence';
}

export interface CaseData {
  id: string;
  applicantName: string;
  requestType: string;
  schemeName: string;
  appliedDate: string;
  coherenceScore: number; // 0 - 100
  completenessScore: number; // 0 - 100
  status: CaseStatus;
  documents: Document[];
  nodes: EntityNode[];
  edges: RelationshipEdge[];
  findings: Finding[];
  expectedDocuments: ExpectedDocument[];
  auditTrail: AuditEvent[];
  coherenceBreakdown: {
    identity: number;
    financial: number;
    relationships: number;
    completeness: number;
  };
}
