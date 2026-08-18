import type { CaseData, EntityNode, RelationshipEdge, ExpectedDocument, AuditEvent } from '../types';
import { initialDocuments } from './documents';

export const initialHeroNodes: EntityNode[] = [
  { id: 'n-applicant', label: 'Ravi Kumar', type: 'citizen', subtext: 'Applicant (38 Yrs)', status: 'verified', details: { 'DOB': '14/05/1988', 'Father Name': 'K. Subramaniam', 'Aadhaar ID': 'XXXX-XXXX-1092', 'Mobile': '+91 98401 *****' } },
  { id: 'n-app-doc', label: 'Application APP-98214', type: 'document', subtext: 'Govt Assistance Form', status: 'verified', details: { 'Form': 'Form A-1 & A-2', 'Ref No': 'APP-98214', 'Submission Date': '12 Aug 2026' } },
  { id: 'n-inc-doc', label: 'Income Cert INC-88192', type: 'document', subtext: 'Revenue Dept Seal', status: 'verified', details: { 'Authority': 'Tahsildar Chennai', 'Issued': '05 Aug 2026', 'Status': 'Validated' } },
  { id: 'n-id-doc', label: 'Identity ID-1092', type: 'document', subtext: 'UIDAI Aadhaar Record', status: 'verified', details: { 'Authority': 'UIDAI', 'Type': 'Identity & Address' } },
  { id: 'n-declared-inc', label: 'Declared Income ₹4.2L', type: 'financial', subtext: 'Annual Household Limit', status: 'verified', details: { 'Amount': '₹4,20,000 / Year', 'Source Document': 'Application APP-98214 Page 2' } },
  { id: 'n-certified-inc', label: 'Certified Income ₹4.1L', type: 'financial', subtext: 'Revenue Certified Value', status: 'verified', details: { 'Amount': '₹4,10,000 / Year', 'Source Document': 'Income Cert INC-88192 Page 1' } },
  { id: 'n-address', label: 'Chennai Residence', type: 'attribute', subtext: 'Anna Nagar, Chennai 600040', status: 'verified', details: { 'Address': 'No. 42, Anna Nagar, Chennai', 'Match Confidence': '99.4%' } }
];

export const initialHeroEdges: RelationshipEdge[] = [
  { id: 'e-1', source: 'n-applicant', target: 'n-app-doc', label: 'submitted', type: 'submitted', status: 'verified', documentSource: 'Government Assistance Application', documentPage: 1, confidence: 99.8 },
  { id: 'e-2', source: 'n-applicant', target: 'n-declared-inc', label: 'declares', type: 'declares', status: 'verified', documentSource: 'Government Assistance Application', documentPage: 2, confidence: 99.2 },
  { id: 'e-3', source: 'n-inc-doc', target: 'n-certified-inc', label: 'verifies', type: 'verifies', status: 'verified', documentSource: 'Income Certificate', documentPage: 1, confidence: 99.1 },
  { id: 'e-4', source: 'n-applicant', target: 'n-id-doc', label: 'holds', type: 'verifies', status: 'verified', documentSource: 'Identity Proof', documentPage: 1, confidence: 99.6 },
  { id: 'e-5', source: 'n-id-doc', target: 'n-address', label: 'verifies location', type: 'verifies', status: 'verified', documentSource: 'Identity Proof', documentPage: 1, confidence: 97.8 }
];

export const initialExpectedDocuments: ExpectedDocument[] = [
  { id: 'exp-1', name: 'Government Assistance Application', type: 'Application', isRequired: true, status: 'PRESENT' },
  { id: 'exp-2', name: 'Identity Proof', type: 'Identity Proof', isRequired: true, status: 'PRESENT' },
  { id: 'exp-3', name: 'Income Certificate', type: 'Income Certificate', isRequired: true, status: 'PRESENT' },
  { id: 'exp-4', name: 'Bank Statement', type: 'Bank Statement', isRequired: false, status: 'NOT OBSERVED', observedInSimilarCasesPercent: 78, confidence: 'MEDIUM', recommendation: 'Consider requesting 3-month bank transaction statement for income validation.' },
  { id: 'exp-5', name: 'Residence Proof', type: 'Residence Proof', isRequired: false, status: 'NOT OBSERVED', observedInSimilarCasesPercent: 42, confidence: 'LOW', recommendation: 'Optional auxiliary check if address mismatch occurs.' },
  { id: 'exp-6', name: 'Supporting Declaration', type: 'Supporting Declaration', isRequired: true, status: 'PRESENT' }
];

export const initialAuditTrail: AuditEvent[] = [
  { id: 'a-1', timestamp: '2026-08-12 09:30:00', event: 'Document Uploaded', actor: 'System Ingestion', source: 'Application.pdf', details: 'Form A-1 and A-2 uploaded to case GOV-2026-04172', type: 'upload' },
  { id: 'a-2', timestamp: '2026-08-12 09:30:15', event: 'Extraction Completed', actor: 'LCCE Extraction Pipeline', source: 'Application.pdf', details: 'Extracted Applicant Name, ID, Address, Declared Income (99.4% confidence)', type: 'extraction' },
  { id: 'a-3', timestamp: '2026-08-12 10:15:00', event: 'Document Uploaded', actor: 'System Ingestion', source: 'IdentityProof.pdf', details: 'UIDAI Aadhaar Document ingested', type: 'upload' },
  { id: 'a-4', timestamp: '2026-08-12 10:15:10', event: 'Entity Resolved', actor: 'LCCE Entity Engine', source: 'IdentityProof.pdf', details: 'Entity "Ravi Kumar" matched with 99.8% cross-document confidence', type: 'entity' },
  { id: 'a-5', timestamp: '2026-08-13 11:00:00', event: 'Document Uploaded', actor: 'System Ingestion', source: 'IncomeCertificate.pdf', details: 'Tahsildar Income Certificate ingested', type: 'upload' },
  { id: 'a-6', timestamp: '2026-08-13 11:00:20', event: 'Coherence Evaluated', actor: 'LCCE Coherence Engine', source: 'IncomeCertificate.pdf', details: 'Declared Income (₹4.2L) vs Certified Income (₹4.1L) verified within tolerance (Coherence: 91/100)', type: 'coherence' }
];

export const heroCaseData: CaseData = {
  id: 'GOV-2026-04172',
  applicantName: 'Ravi Kumar',
  requestType: 'Income-Based Government Assistance',
  schemeName: 'Direct Financial Assistance Scheme 2026',
  appliedDate: '12 Aug 2026',
  coherenceScore: 91,
  completenessScore: 100,
  status: 'VERIFIED',
  documents: initialDocuments,
  nodes: initialHeroNodes,
  edges: initialHeroEdges,
  findings: [],
  expectedDocuments: initialExpectedDocuments,
  auditTrail: initialAuditTrail,
  coherenceBreakdown: {
    identity: 94,
    financial: 92,
    relationships: 88,
    completeness: 100
  }
};
