import { BatchStatus, OfferStatus } from './types';

export const APP_NAME = 'RxAdvance';
export const APP_TAGLINE = 'Get paid today. Not in 38 days.';

export const NAV_LINKS = [
  { href: '/dashboard', label: 'Dashboard', icon: 'LayoutDashboard' },
  { href: '/batches/new', label: 'Upload Batch', icon: 'Upload' },
  { href: '/settings', label: 'Settings', icon: 'Settings' },
] as const;

export const BATCH_STATUS_LABELS: Record<BatchStatus, string> = {
  uploaded: 'Uploaded',
  verifying: 'Verifying',
  eligible: 'Eligible',
  needs_review: 'Needs Review',
  offer_ready: 'Offer Ready',
  funded: 'Funded',
};

export const BATCH_STATUS_COLORS: Record<BatchStatus, string> = {
  uploaded: 'bg-zinc-100 text-zinc-600',
  verifying: 'bg-amber-50 text-amber-700',
  eligible: 'bg-blue-50 text-blue-700',
  needs_review: 'bg-orange-50 text-orange-700',
  offer_ready: 'bg-blue-50 text-blue-700',
  funded: 'bg-green-50 text-green-700',
};

export const OFFER_STATUS_LABELS: Record<OfferStatus, string> = {
  available: 'Available',
  accepted: 'Accepted',
  expired: 'Expired',
};

export const OFFER_STATUS_COLORS: Record<OfferStatus, string> = {
  available: 'bg-blue-50 text-blue-700',
  accepted: 'bg-green-50 text-green-700',
  expired: 'bg-zinc-100 text-zinc-500',
};

export const FLAG_REASON_LABELS: Record<string, string> = {
  duplicate: 'Duplicate Claim',
  payer_excluded: 'Payer Not Enrolled',
  age_over_90_days: 'Past 90-Day Window',
  missing_ndc: 'Missing NDC Code',
  reversal_pending: 'Reversal Pending',
};

export const INDUSTRY_AVG_DSO = 45;
