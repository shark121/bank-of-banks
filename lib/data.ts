import { PharmacyProfile, ClaimBatch, AdvanceOffer, FundingEvent } from './types';

export const PHARMACY: PharmacyProfile = {
  id: 'sunrise-001',
  businessName: 'Sunrise Community Pharmacy',
  state: 'Texas',
  locations: 3,
  avgMonthlyClaims: 284000,
  avgDSO: 38,
  bankStatus: 'verified',
  npi: '1234567890',
  contactEmail: 'ops@sunrisepharm.com',
  routingLast4: '2341',
  accountLast4: '4821',
};

export const BATCHES: ClaimBatch[] = [
  {
    batchId: 'batch-001',
    uploadedAt: '2026-03-01T09:14:00Z',
    payerName: 'Express Scripts',
    claimCount: 142,
    grossAmount: 67400,
    eligibleAmount: 61200,
    flaggedAmount: 6200,
    reimbursementEtaDays: 32,
    status: 'funded',
    eligibleClaims: [
      { claimId: 'CLM-10041', patientInitials: 'R.M.', payerName: 'Express Scripts', serviceDate: '2026-02-14', amount: 1420, ndcCode: '00071-0155-23' },
      { claimId: 'CLM-10042', patientInitials: 'T.W.', payerName: 'Express Scripts', serviceDate: '2026-02-15', amount: 890, ndcCode: '00093-0058-01' },
      { claimId: 'CLM-10043', patientInitials: 'L.P.', payerName: 'Express Scripts', serviceDate: '2026-02-16', amount: 2100, ndcCode: '00378-0221-05' },
      { claimId: 'CLM-10044', patientInitials: 'A.K.', payerName: 'Express Scripts', serviceDate: '2026-02-17', amount: 760, ndcCode: '51672-4082-02' },
      { claimId: 'CLM-10045', patientInitials: 'D.H.', payerName: 'Express Scripts', serviceDate: '2026-02-18', amount: 3300, ndcCode: '00006-0021-31' },
      { claimId: 'CLM-10046', patientInitials: 'S.B.', payerName: 'Express Scripts', serviceDate: '2026-02-19', amount: 1150, ndcCode: '00173-0462-00' },
      { claimId: 'CLM-10047', patientInitials: 'M.C.', payerName: 'Express Scripts', serviceDate: '2026-02-20', amount: 670, ndcCode: '00228-3105-11' },
      { claimId: 'CLM-10048', patientInitials: 'J.O.', payerName: 'Express Scripts', serviceDate: '2026-02-21', amount: 2450, ndcCode: '00781-5077-31' },
      { claimId: 'CLM-10049', patientInitials: 'N.F.', payerName: 'Express Scripts', serviceDate: '2026-02-22', amount: 980, ndcCode: '00049-3900-30' },
      { claimId: 'CLM-10050', patientInitials: 'P.G.', payerName: 'Express Scripts', serviceDate: '2026-02-23', amount: 1480, ndcCode: '00069-0153-41' },
    ],
    flaggedClaims: [
      { claimId: 'CLM-10051', patientInitials: 'H.Y.', payerName: 'Express Scripts', serviceDate: '2025-11-01', amount: 2200, reason: 'age_over_90_days' },
      { claimId: 'CLM-10052', patientInitials: 'C.Z.', payerName: 'Express Scripts', serviceDate: '2026-02-10', amount: 890, reason: 'duplicate' },
      { claimId: 'CLM-10053', patientInitials: 'V.L.', payerName: 'Express Scripts', serviceDate: '2026-02-12', amount: 1540, reason: 'reversal_pending' },
      { claimId: 'CLM-10054', patientInitials: 'B.R.', payerName: 'Express Scripts', serviceDate: '2026-02-18', amount: 1570, reason: 'missing_ndc' },
    ],
  },
  {
    batchId: 'batch-002',
    uploadedAt: '2026-03-14T11:30:00Z',
    payerName: 'CVS Caremark',
    claimCount: 89,
    grossAmount: 41200,
    eligibleAmount: 35844,
    flaggedAmount: 5356,
    reimbursementEtaDays: 41,
    status: 'offer_ready',
    eligibleClaims: [
      { claimId: 'CLM-20041', patientInitials: 'E.A.', payerName: 'CVS Caremark', serviceDate: '2026-03-01', amount: 3200, ndcCode: '00071-0155-23' },
      { claimId: 'CLM-20042', patientInitials: 'F.B.', payerName: 'CVS Caremark', serviceDate: '2026-03-02', amount: 1800, ndcCode: '00093-0058-01' },
      { claimId: 'CLM-20043', patientInitials: 'G.C.', payerName: 'CVS Caremark', serviceDate: '2026-03-03', amount: 4100, ndcCode: '00378-0221-05' },
      { claimId: 'CLM-20044', patientInitials: 'H.D.', payerName: 'CVS Caremark', serviceDate: '2026-03-04', amount: 920, ndcCode: '51672-4082-02' },
      { claimId: 'CLM-20045', patientInitials: 'I.E.', payerName: 'CVS Caremark', serviceDate: '2026-03-05', amount: 2700, ndcCode: '00006-0021-31' },
      { claimId: 'CLM-20046', patientInitials: 'J.F.', payerName: 'CVS Caremark', serviceDate: '2026-03-06', amount: 5600, ndcCode: '00173-0462-00' },
      { claimId: 'CLM-20047', patientInitials: 'K.G.', payerName: 'CVS Caremark', serviceDate: '2026-03-07', amount: 1240, ndcCode: '00228-3105-11' },
      { claimId: 'CLM-20048', patientInitials: 'L.H.', payerName: 'CVS Caremark', serviceDate: '2026-03-08', amount: 3884, ndcCode: '00781-5077-31' },
      { claimId: 'CLM-20049', patientInitials: 'M.I.', payerName: 'CVS Caremark', serviceDate: '2026-03-09', amount: 4200, ndcCode: '00049-3900-30' },
      { claimId: 'CLM-20050', patientInitials: 'N.J.', payerName: 'CVS Caremark', serviceDate: '2026-03-10', amount: 8200, ndcCode: '00069-0153-41' },
    ],
    flaggedClaims: [
      { claimId: 'CLM-20051', patientInitials: 'O.K.', payerName: 'Anthem', serviceDate: '2026-03-01', amount: 1800, reason: 'payer_excluded' },
      { claimId: 'CLM-20052', patientInitials: 'P.L.', payerName: 'CVS Caremark', serviceDate: '2026-03-02', amount: 1100, reason: 'duplicate' },
      { claimId: 'CLM-20053', patientInitials: 'Q.M.', payerName: 'CVS Caremark', serviceDate: '2026-03-03', amount: 2456, reason: 'missing_ndc' },
    ],
  },
  {
    batchId: 'batch-003',
    uploadedAt: '2026-03-16T08:02:00Z',
    payerName: 'UnitedHealth',
    claimCount: 211,
    grossAmount: 98700,
    eligibleAmount: 0,
    flaggedAmount: 0,
    reimbursementEtaDays: 45,
    status: 'verifying',
    eligibleClaims: [],
    flaggedClaims: [],
  },
  {
    batchId: 'batch-004',
    uploadedAt: '2026-02-10T14:20:00Z',
    payerName: 'Humana',
    claimCount: 54,
    grossAmount: 22100,
    eligibleAmount: 19800,
    flaggedAmount: 2300,
    reimbursementEtaDays: 38,
    status: 'uploaded',
    eligibleClaims: [
      { claimId: 'CLM-40041', patientInitials: 'R.S.', payerName: 'Humana', serviceDate: '2026-01-28', amount: 4200, ndcCode: '00071-0155-23' },
      { claimId: 'CLM-40042', patientInitials: 'S.T.', payerName: 'Humana', serviceDate: '2026-01-29', amount: 3100, ndcCode: '00093-0058-01' },
      { claimId: 'CLM-40043', patientInitials: 'T.U.', payerName: 'Humana', serviceDate: '2026-01-30', amount: 2800, ndcCode: '00378-0221-05' },
      { claimId: 'CLM-40044', patientInitials: 'U.V.', payerName: 'Humana', serviceDate: '2026-01-31', amount: 9700, ndcCode: '51672-4082-02' },
    ],
    flaggedClaims: [
      { claimId: 'CLM-40051', patientInitials: 'V.W.', payerName: 'Humana', serviceDate: '2025-10-15', amount: 2300, reason: 'age_over_90_days' },
    ],
  },
];

export const OFFERS: AdvanceOffer[] = [
  {
    offerId: 'offer-001',
    batchId: 'batch-001',
    advanceRate: 0.85,
    advanceAmount: 52020,
    feePercent: 0.025,
    feeAmount: 1300,
    netAmount: 50720,
    disbursementEtaHours: 4,
    expiresAt: '2026-03-05T18:00:00Z',
    status: 'accepted',
  },
  {
    offerId: 'offer-002',
    batchId: 'batch-002',
    advanceRate: 0.87,
    advanceAmount: 31184,
    feePercent: 0.022,
    feeAmount: 686,
    netAmount: 30498,
    disbursementEtaHours: 4,
    expiresAt: '2026-03-19T20:00:00Z',
    status: 'available',
  },
];

export const FUNDING_EVENTS: FundingEvent[] = [
  {
    id: 'fe-001',
    offerId: 'offer-001',
    label: 'Offer Accepted',
    description: 'You accepted the advance offer for batch-001.',
    timestamp: '2026-03-01T14:14:00Z',
    status: 'complete',
    iconType: 'check',
  },
  {
    id: 'fe-002',
    offerId: 'offer-001',
    label: 'Identity Verified',
    description: 'Pharmacy credentials and NPI confirmed.',
    timestamp: '2026-03-01T14:47:00Z',
    status: 'complete',
    iconType: 'check',
  },
  {
    id: 'fe-003',
    offerId: 'offer-001',
    label: 'ACH Initiated',
    description: 'Bank transfer request submitted to your financial institution.',
    timestamp: '2026-03-01T16:21:00Z',
    status: 'complete',
    iconType: 'bank',
  },
  {
    id: 'fe-004',
    offerId: 'offer-001',
    label: 'Funds in Transit',
    description: 'Your funds are on the way. ACH processing in progress.',
    timestamp: '2026-03-01T18:00:00Z',
    status: 'active',
    iconType: 'dollar',
  },
  {
    id: 'fe-005',
    offerId: 'offer-001',
    label: 'Deposit Complete',
    description: 'Funds will appear in your account ending in 4821.',
    timestamp: '2026-03-02T06:00:00Z',
    status: 'pending',
    iconType: 'clock',
  },
];

export function getBatchById(id: string): ClaimBatch | undefined {
  return BATCHES.find((b) => b.batchId === id);
}

export function getOfferById(id: string): AdvanceOffer | undefined {
  return OFFERS.find((o) => o.offerId === id);
}

export function getOfferByBatchId(batchId: string): AdvanceOffer | undefined {
  return OFFERS.find((o) => o.batchId === batchId);
}

export function getFundingEventsByOfferId(offerId: string): FundingEvent[] {
  return FUNDING_EVENTS.filter((e) => e.offerId === offerId);
}
