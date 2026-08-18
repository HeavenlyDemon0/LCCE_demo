import type { Document } from '../types';

export const initialDocuments: Document[] = [
  {
    id: 'doc-1',
    name: 'Government Assistance Application',
    type: 'Application',
    language: 'English',
    pages: 2,
    confidence: 99.4,
    status: 'PROCESSED',
    uploadedAt: '2026-08-12 09:30 AM',
    fileSize: '1.2 MB',
    referenceNo: 'APP-98214',
    issuingAuthority: 'Department of Social Welfare',
    issueDate: '12 Aug 2026',
    contentPages: [
      {
        pageNumber: 1,
        title: 'Form A-1: Applicant Details & Personal Information',
        extractedFields: [
          { id: 'f-1', key: 'applicantName', label: 'APPLICANT NAME', value: 'Ravi Kumar', confidence: 99.8, page: 1, boundingBox: { x: 25, y: 18, width: 40, height: 4 } },
          { id: 'f-2', key: 'applicationId', label: 'APPLICATION ID', value: 'APP-98214', confidence: 99.9, page: 1, boundingBox: { x: 70, y: 12, width: 25, height: 4 } },
          { id: 'f-3', key: 'address', label: 'RESIDENTIAL ADDRESS', value: 'No. 42, Anna Nagar, Chennai, Tamil Nadu - 600040', confidence: 97.5, page: 1, boundingBox: { x: 25, y: 35, width: 65, height: 6 } },
          { id: 'f-4', key: 'requestType', label: 'SCHEME REQUEST', value: 'Income-Based Government Assistance', confidence: 99.1, page: 1, boundingBox: { x: 25, y: 48, width: 50, height: 4 } }
        ],
        rawText: `GOVERNMENT OF TAMIL NADU - SOCIAL WELFARE DEPARTMENT
APPLICATION FOR FINANCIAL ASSISTANCE SCHEME (2026)

Application Ref: APP-98214                         Date: 12/08/2026
1. Name of Applicant: Ravi Kumar
2. Father's Name: K. Subramaniam
3. Date of Birth: 14/05/1988
4. Gender: Male
5. Residential Address: No. 42, Anna Nagar, Chennai, Tamil Nadu - 600040
6. Scheme Requested: Income-Based Government Assistance
7. Contact Mobile: +91 98401 *****`,
        highlightBoxes: [
          { label: 'Applicant Name', x: 24, y: 17, width: 42, height: 5, color: '#3b82f6' },
          { label: 'Application ID', x: 69, y: 11, width: 27, height: 5, color: '#10b981' }
        ]
      },
      {
        pageNumber: 2,
        title: 'Form A-2: Financial Declaration & Undertaking',
        extractedFields: [
          { id: 'f-5', key: 'declaredIncome', label: 'DECLARED ANNUAL INCOME', value: '₹4,20,000', confidence: 99.2, page: 2, boundingBox: { x: 30, y: 28, width: 35, height: 5 } },
          { id: 'f-6', key: 'occupation', label: 'PRIMARY OCCUPATION', value: 'Independent Service Specialist', confidence: 96.4, page: 2, boundingBox: { x: 30, y: 40, width: 45, height: 4 } }
        ],
        rawText: `DECLARATION OF HOUSEHOLD INCOME & ASSETS

I, Ravi Kumar, hereby solemnly declare that:
1. Total Annual Household Income from all sources does not exceed ₹4,20,000 (Rupees Four Lakh Twenty Thousand Only).
2. Primary Occupation: Independent Service Specialist.
3. Number of Dependent Family Members: 3.

Signature of Applicant: [Ravi Kumar]
Verified by Desk Officer: [STAMP: GOVT OF TN - VERIFIED]`,
        highlightBoxes: [
          { label: 'Declared Income (₹4.2L)', x: 29, y: 27, width: 37, height: 6, color: '#ef4444' }
        ]
      }
    ]
  },
  {
    id: 'doc-2',
    name: 'Identity Proof',
    type: 'Identity Proof',
    language: 'English',
    pages: 1,
    confidence: 98.7,
    status: 'PROCESSED',
    uploadedAt: '2026-08-12 10:15 AM',
    fileSize: '850 KB',
    referenceNo: 'ID-7729-1092',
    issuingAuthority: 'Unique Identification Authority of India',
    issueDate: '10 Jan 2021',
    contentPages: [
      {
        pageNumber: 1,
        title: 'Government Identity Document',
        extractedFields: [
          { id: 'f-7', key: 'identityName', label: 'FULL NAME', value: 'Ravi Kumar', confidence: 99.6, page: 1, boundingBox: { x: 35, y: 22, width: 40, height: 4 } },
          { id: 'f-8', key: 'idNumber', label: 'UNIQUE ID NO.', value: 'XXXX-XXXX-1092', confidence: 98.9, page: 1, boundingBox: { x: 35, y: 32, width: 45, height: 4 } },
          { id: 'f-9', key: 'idAddress', label: 'REGISTERED ADDRESS', value: 'No. 42, Anna Nagar, Chennai, Tamil Nadu - 600040', confidence: 97.8, page: 1, boundingBox: { x: 35, y: 45, width: 55, height: 8 } }
        ],
        rawText: `UNIQUE IDENTIFICATION AUTHORITY OF INDIA
GOVERNMENT OF INDIA

Name: Ravi Kumar
DOB: 14/05/1988
Gender: MALE
ID No: XXXX-XXXX-1092

Address:
No. 42, Anna Nagar, Chennai,
Tamil Nadu - 600040

[QR CODE PLACEHOLDER] [EMBLEM OF INDIA]`,
        highlightBoxes: [
          { label: 'Verified Name', x: 34, y: 21, width: 42, height: 5, color: '#3b82f6' }
        ]
      }
    ]
  },
  {
    id: 'doc-3',
    name: 'Income Certificate',
    type: 'Income Certificate',
    language: 'English',
    pages: 1,
    confidence: 98.4,
    status: 'PROCESSED',
    uploadedAt: '2026-08-13 11:00 AM',
    fileSize: '1.5 MB',
    referenceNo: 'INC-2026-88192',
    issuingAuthority: 'Revenue Department, Zonal Office Chennai',
    issueDate: '05 Aug 2026',
    contentPages: [
      {
        pageNumber: 1,
        title: 'Official Income Certificate',
        extractedFields: [
          { id: 'f-10', key: 'certifiedIncome', label: 'CERTIFIED ANNUAL INCOME', value: '₹4,10,000', confidence: 99.1, page: 1, boundingBox: { x: 25, y: 38, width: 50, height: 5 } },
          { id: 'f-11', key: 'certName', label: 'CERTIFICATE ISSUED TO', value: 'Ravi Kumar', confidence: 99.5, page: 1, boundingBox: { x: 25, y: 25, width: 40, height: 4 } },
          { id: 'f-12', key: 'certId', label: 'CERTIFICATE REF NO', value: 'INC-2026-88192', confidence: 99.8, page: 1, boundingBox: { x: 60, y: 15, width: 35, height: 4 } }
        ],
        rawText: `REVENUE DEPARTMENT - GOVERNMENT OF TAMIL NADU
CERTIFICATE OF ANNUAL HOUSEHOLD INCOME

Certificate No: INC-2026-88192                      Date: 05/08/2026

This is to certify that Sri Ravi Kumar, son of K. Subramaniam, residing at No. 42, Anna Nagar, Chennai, Tamil Nadu has an annual family income of ₹4,10,000/- (Rupees Four Lakh Ten Thousand Only) from all sources for the Financial Year 2025-2026.

Issued under the seal of Tahsildar, Egmore-Nungambakkam Taluk.

[DIGITAL SIGNATURE VALIDATED - TAHSILDAR]`,
        highlightBoxes: [
          { label: 'Certified Income (₹4.1L)', x: 24, y: 37, width: 52, height: 6, color: '#3b82f6' }
        ]
      }
    ]
  },
  {
    id: 'doc-4',
    name: 'Supporting Declaration',
    type: 'Supporting Declaration',
    language: 'English',
    pages: 1,
    confidence: 96.2,
    status: 'PROCESSED',
    uploadedAt: '2026-08-13 02:45 PM',
    fileSize: '920 KB',
    referenceNo: 'DEC-55102',
    issuingAuthority: 'Notary Public, High Court Jurisdiction',
    issueDate: '08 Aug 2026',
    contentPages: [
      {
        pageNumber: 1,
        title: 'Notarized Affidavit & Declaration',
        extractedFields: [
          { id: 'f-13', key: 'declarantName', label: 'DECLARANT', value: 'Ravi Kumar', confidence: 98.2, page: 1, boundingBox: { x: 20, y: 20, width: 40, height: 4 } },
          { id: 'f-14', key: 'noOtherIncome', label: 'UNDISCLOSED INCOME STANCE', value: 'No undisclosed financial accounts', confidence: 95.8, page: 1, boundingBox: { x: 20, y: 45, width: 60, height: 6 } }
        ],
        rawText: `BEFORE THE NOTARY PUBLIC AT CHENNAI
AFFIDAVIT

I, Ravi Kumar, aged 38 years, residing at No. 42, Anna Nagar, Chennai, do hereby affirm on oath as follows:
1. All documents submitted towards the Government Assistance Application APP-98214 are genuine.
2. I do not operate any secondary business entities or undisclosed commercial accounts.

Solemnly affirmed at Chennai on 08/08/2026.
[SEAL & STAMP: ADVOCATE & NOTARY PUBLIC]`,
        highlightBoxes: [
          { label: 'Notarized Affirmation', x: 19, y: 19, width: 42, height: 5, color: '#10b981' }
        ]
      }
    ]
  }
];

export const demoAddableBankStatement: Document = {
  id: 'doc-5',
  name: 'Bank Statement',
  type: 'Bank Statement',
  language: 'English',
  pages: 3,
  confidence: 94.8,
  status: 'PROCESSED',
  uploadedAt: '2026-08-14 10:00 AM',
  fileSize: '2.4 MB',
  referenceNo: 'BS-991204',
  issuingAuthority: 'State Bank of India - Main Branch Chennai',
  issueDate: '10 Aug 2026',
  contentPages: [
    {
      pageNumber: 1,
      title: 'Account Overview & Summary',
      extractedFields: [
        { id: 'f-15', key: 'bankAccountHolder', label: 'ACCOUNT HOLDER', value: 'Ravi Kumar', confidence: 99.1, page: 1, boundingBox: { x: 25, y: 20, width: 40, height: 4 } },
        { id: 'f-16', key: 'accountNo', label: 'ACCOUNT NUMBER', value: '30491029481', confidence: 99.4, page: 1, boundingBox: { x: 25, y: 28, width: 40, height: 4 } }
      ],
      rawText: `STATE BANK OF INDIA - CHENNAI MAIN BRANCH
STATEMENT OF ACCOUNT FOR PERIOD 01-MAY-2026 TO 31-JUL-2026

Account Name: Ravi Kumar
Account Number: 30491029481
Branch Code: 000800
IFSC Code: SBIN0000800`,
      highlightBoxes: [{ label: 'Account Holder', x: 24, y: 19, width: 42, height: 5, color: '#3b82f6' }]
    },
    {
      pageNumber: 2,
      title: 'Transaction Details (May - June 2026)',
      extractedFields: [
        { id: 'f-17', key: 'monthlyCreditsMay', label: 'MAY CREDITS', value: '₹2,85,000', confidence: 95.2, page: 2, boundingBox: { x: 50, y: 40, width: 30, height: 4 } },
        { id: 'f-18', key: 'monthlyCreditsJune', label: 'JUNE CREDITS', value: '₹3,10,000', confidence: 94.6, page: 2, boundingBox: { x: 50, y: 65, width: 30, height: 4 } }
      ],
      rawText: `MONTHLY TRANSACTION SUMMARY:
MAY 2026 TOTAL CREDITS: ₹2,85,000
JUNE 2026 TOTAL CREDITS: ₹3,10,000`,
      highlightBoxes: [{ label: 'Observed Credits', x: 49, y: 39, width: 32, height: 5, color: '#ef4444' }]
    },
    {
      pageNumber: 3,
      title: 'Assessment Summary & Credit Totals',
      extractedFields: [
        { id: 'f-19', key: 'totalObservedCredits', label: 'OBSERVED CREDITS (3 MO)', value: '₹8,70,000', confidence: 96.5, page: 3, boundingBox: { x: 25, y: 35, width: 55, height: 8 } },
        { id: 'f-20', key: 'avgMonthlyCredit', label: 'AVG MONTHLY INFLOW', value: '₹2,90,000', confidence: 95.0, page: 3, boundingBox: { x: 25, y: 50, width: 45, height: 5 } }
      ],
      rawText: `ASSESSMENT PERIOD CUMULATIVE SUMMARY

Total Debits: ₹4,15,000
Total Observed Credits: ₹8,70,000 (Rupees Eight Lakh Seventy Thousand Only)
Average Monthly Inflow: ₹2,90,000

* Note: High frequency commercial incoming UPI transfers observed from multiple vendor handles.`,
      highlightBoxes: [
        { label: 'Observed Credits: ₹8,70,000', x: 24, y: 34, width: 57, height: 10, color: '#ef4444' }
      ]
    }
  ]
};

export const demoAddablePropertyRecord: Document = {
  id: 'doc-6',
  name: 'Property Ownership Record',
  type: 'Property Record',
  language: 'English',
  pages: 1,
  confidence: 97.3,
  status: 'PROCESSED',
  uploadedAt: '2026-08-14 11:30 AM',
  fileSize: '1.8 MB',
  referenceNo: 'PR-330192',
  issuingAuthority: 'Registration & Stamp Department, Govt of TN',
  issueDate: '15 Mar 2024',
  contentPages: [
    {
      pageNumber: 1,
      title: 'Land & Building Valuation Register (Patta / Encumbrance)',
      extractedFields: [
        { id: 'f-21', key: 'propertyOwner', label: 'REGISTERED OWNER', value: 'Ravi Kumar', confidence: 99.2, page: 1, boundingBox: { x: 25, y: 22, width: 40, height: 4 } },
        { id: 'f-22', key: 'propertyValuation', label: 'ESTIMATED MARKET VALUE', value: '₹42,00,000', confidence: 96.8, page: 1, boundingBox: { x: 25, y: 40, width: 45, height: 5 } },
        { id: 'f-23', key: 'propertyLocation', label: 'PROPERTY LOCATION', value: 'Plot 18, Tambaram Sector 3, Chennai', confidence: 95.4, page: 1, boundingBox: { x: 25, y: 55, width: 60, height: 5 } }
      ],
      rawText: `REGISTRATION DEPARTMENT - GOVERNMENT OF TAMIL NADU
EXTRACT FROM LAND VALUATION REGISTER

Document No: PR-330192                                    Year: 2024
Owner Name: Ravi Kumar, S/o K. Subramaniam
Property Type: Residential Building (1200 Sq Ft)
Location: Plot 18, Tambaram Sector 3, Chennai

Guideline / Market Value: ₹42,00,000/- (Rupees Forty Two Lakhs Only)
Encumbrance Status: NIL

[DIGITAL STAMP & REVENUE SEAL]`,
      highlightBoxes: [
        { label: 'Property Owner: Ravi Kumar', x: 24, y: 21, width: 42, height: 5, color: '#3b82f6' },
        { label: 'Market Value: ₹42L', x: 24, y: 39, width: 47, height: 6, color: '#10b981' }
      ]
    }
  ]
};
