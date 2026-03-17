export type BankStatus = 'verified' | 'pending' | 'unverified';
export type BatchStatus = 'uploaded' | 'verifying' | 'eligible' | 'needs_review' | 'offer_ready' | 'funded';
export type OfferStatus = 'available' | 'accepted' | 'expired';
export type FundingStepStatus = 'complete' | 'active' | 'pending';
export type FlagReason =
  | 'duplicate'
  | 'payer_excluded'
  | 'age_over_90_days'
  | 'missing_ndc'
  | 'reversal_pending';

export interface PharmacyProfile {
  id: string;
  businessName: string;
  state: string;
  locations: number;
  avgMonthlyClaims: number;
  avgDSO: number;
  bankStatus: BankStatus;
  npi: string;
  contactEmail: string;
  routingLast4: string;
  accountLast4: string;
}

export interface EligibleClaim {
  claimId: string;
  patientInitials: string;
  payerName: string;
  serviceDate: string;
  amount: number;
  ndcCode: string;
}

export interface FlaggedClaim {
  claimId: string;
  patientInitials: string;
  payerName: string;
  serviceDate: string;
  amount: number;
  reason: FlagReason;
}

export interface ClaimBatch {
  batchId: string;
  uploadedAt: string;
  payerName: string;
  claimCount: number;
  grossAmount: number;
  eligibleAmount: number;
  flaggedAmount: number;
  reimbursementEtaDays: number;
  status: BatchStatus;
  eligibleClaims: EligibleClaim[];
  flaggedClaims: FlaggedClaim[];
}

export interface AdvanceOffer {
  offerId: string;
  batchId: string;
  advanceRate: number;
  advanceAmount: number;
  feePercent: number;
  feeAmount: number;
  netAmount: number;
  disbursementEtaHours: number;
  expiresAt: string;
  status: OfferStatus;
}

export interface FundingEvent {
  id: string;
  offerId: string;
  label: string;
  description: string;
  timestamp: string;
  status: FundingStepStatus;
  iconType: 'check' | 'clock' | 'bank' | 'dollar';
}
