'use client';
import { useState } from 'react';
import { notFound, useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, AlertTriangle, CheckCircle } from 'lucide-react';
import PageHeader from '@/components/layout/PageHeader';
import PageTransition from '@/components/layout/PageTransition';
import FrostedCard from '@/components/ui/FrostedCard';
import StatusBadge from '@/components/ui/StatusBadge';
import Button from '@/components/ui/Button';
import ProgressBar from '@/components/ui/ProgressBar';
import { getBatchById, getOfferByBatchId } from '@/lib/data';
import { formatCurrency, formatDate, formatClaimId } from '@/lib/utils';
import { FLAG_REASON_LABELS } from '@/lib/constants';
import { cn } from '@/lib/utils';

export default function BatchDetailPage() {
  const params = useParams();
  const batch = getBatchById(params.id as string);
  const [activeTab, setActiveTab] = useState<'eligible' | 'flagged'>('eligible');

  if (!batch) return notFound();

  const offer = getOfferByBatchId(batch.batchId);
  const eligiblePct = batch.grossAmount > 0
    ? (batch.eligibleAmount / batch.grossAmount) * 100
    : 0;
  const isProcessing = batch.status === 'verifying' || batch.status === 'uploaded';

  return (
    <PageTransition>
      <PageHeader
        title={batch.batchId.toUpperCase()}
        subtitle={`${batch.payerName} · Uploaded ${formatDate(batch.uploadedAt)}`}
        action={
          batch.status === 'offer_ready' && offer ? (
            <Link href={`/offers/${offer.offerId}`}>
              <Button>
                Review Offer
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          ) : null
        }
      />

      {/* Summary tiles */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        {[
          { label: 'Total Claims', value: batch.claimCount.toString(), sub: null },
          { label: 'Eligible Amount', value: isProcessing ? '—' : formatCurrency(batch.eligibleAmount), sub: isProcessing ? null : `${batch.eligibleClaims.length} claims`, color: 'text-[#34c759]' },
          { label: 'Flagged Amount', value: isProcessing ? '—' : formatCurrency(batch.flaggedAmount), sub: isProcessing ? null : `${batch.flaggedClaims.length} claims`, color: 'text-[#ff9f0a]' },
        ].map(({ label, value, sub, color }) => (
          <FrostedCard key={label} className="p-5">
            <p className="text-xs text-zinc-400 font-medium mb-1.5">{label}</p>
            <p className={cn('text-2xl font-semibold tracking-tight text-tabular', color || 'text-zinc-900')}>{value}</p>
            {sub && <p className="text-xs text-zinc-400 mt-1">{sub}</p>}
          </FrostedCard>
        ))}
      </div>

      {/* Status + progress */}
      {!isProcessing && batch.grossAmount > 0 && (
        <FrostedCard className="p-5 mb-8">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <StatusBadge status={batch.status} />
              <span className="text-xs text-zinc-400">
                {eligiblePct.toFixed(0)}% of claims are eligible for advance
              </span>
            </div>
            <span className="text-xs text-zinc-400">{formatCurrency(batch.grossAmount)} gross</span>
          </div>
          <div className="relative h-2 w-full bg-zinc-100 rounded-full overflow-hidden">
            <motion.div
              className="absolute left-0 top-0 h-full bg-[#34c759] rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${eligiblePct}%` }}
              transition={{ duration: 0.9, ease: [0.4, 0, 0.2, 1] as [number, number, number, number] }}
            />
            <motion.div
              className="absolute top-0 h-full bg-[#ff9f0a] rounded-full"
              initial={{ width: 0, left: `${eligiblePct}%` }}
              animate={{ width: `${100 - eligiblePct}%`, left: `${eligiblePct}%` }}
              transition={{ duration: 0.9, ease: [0.4, 0, 0.2, 1] as [number, number, number, number], delay: 0.1 }}
            />
          </div>
          <div className="flex gap-5 mt-2.5">
            <span className="flex items-center gap-1.5 text-xs text-zinc-400">
              <span className="w-2 h-2 rounded-full bg-[#34c759]" />
              Eligible
            </span>
            <span className="flex items-center gap-1.5 text-xs text-zinc-400">
              <span className="w-2 h-2 rounded-full bg-[#ff9f0a]" />
              Flagged
            </span>
          </div>
        </FrostedCard>
      )}

      {isProcessing ? (
        <FrostedCard className="p-12 text-center">
          <div className="w-12 h-12 rounded-2xl bg-amber-50 flex items-center justify-center mx-auto mb-4">
            <svg className="animate-spin w-6 h-6 text-amber-500" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
          </div>
          <p className="font-medium text-zinc-700">Verification in progress</p>
          <p className="text-sm text-zinc-400 mt-1">Claims are being analyzed. Check back shortly.</p>
        </FrostedCard>
      ) : (
        /* Claim tables */
        <FrostedCard>
          {/* Tabs */}
          <div className="flex border-b border-zinc-100 px-6">
            {([
              { key: 'eligible', label: `Eligible (${batch.eligibleClaims.length})`, icon: CheckCircle },
              { key: 'flagged', label: `Flagged (${batch.flaggedClaims.length})`, icon: AlertTriangle },
            ] as const).map(({ key, label, icon: Icon }) => (
              <button
                key={key}
                onClick={() => setActiveTab(key)}
                className={cn(
                  'flex items-center gap-2 px-1 py-4 mr-6 text-sm font-medium border-b-2 transition-colors',
                  activeTab === key
                    ? 'border-[#0071e3] text-[#0071e3]'
                    : 'border-transparent text-zinc-400 hover:text-zinc-600'
                )}
              >
                <Icon className="w-3.5 h-3.5" />
                {label}
              </button>
            ))}
          </div>

          <div className="overflow-x-auto">
            {activeTab === 'eligible' ? (
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-zinc-100">
                    <th className="text-left px-6 py-3 text-xs font-medium text-zinc-400 uppercase tracking-wide">Claim ID</th>
                    <th className="text-left px-4 py-3 text-xs font-medium text-zinc-400 uppercase tracking-wide">Patient</th>
                    <th className="text-left px-4 py-3 text-xs font-medium text-zinc-400 uppercase tracking-wide">Service Date</th>
                    <th className="text-left px-4 py-3 text-xs font-medium text-zinc-400 uppercase tracking-wide">NDC</th>
                    <th className="text-right px-6 py-3 text-xs font-medium text-zinc-400 uppercase tracking-wide">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-50">
                  {batch.eligibleClaims.map((claim) => (
                    <tr key={claim.claimId} className="hover:bg-zinc-50/50 transition-colors">
                      <td className="px-6 py-3.5 font-mono text-xs text-zinc-600">{formatClaimId(claim.claimId)}</td>
                      <td className="px-4 py-3.5 text-zinc-700">{claim.patientInitials}</td>
                      <td className="px-4 py-3.5 text-zinc-500">{formatDate(claim.serviceDate, true)}</td>
                      <td className="px-4 py-3.5 font-mono text-xs text-zinc-400">{claim.ndcCode}</td>
                      <td className="px-6 py-3.5 text-right font-medium text-zinc-900 tabular-nums">{formatCurrency(claim.amount)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-zinc-100">
                    <th className="text-left px-6 py-3 text-xs font-medium text-zinc-400 uppercase tracking-wide">Claim ID</th>
                    <th className="text-left px-4 py-3 text-xs font-medium text-zinc-400 uppercase tracking-wide">Patient</th>
                    <th className="text-left px-4 py-3 text-xs font-medium text-zinc-400 uppercase tracking-wide">Service Date</th>
                    <th className="text-left px-4 py-3 text-xs font-medium text-zinc-400 uppercase tracking-wide">Reason</th>
                    <th className="text-right px-6 py-3 text-xs font-medium text-zinc-400 uppercase tracking-wide">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-50">
                  {batch.flaggedClaims.map((claim) => (
                    <tr key={claim.claimId} className="hover:bg-zinc-50/50 transition-colors">
                      <td className="px-6 py-3.5 font-mono text-xs text-zinc-600">{formatClaimId(claim.claimId)}</td>
                      <td className="px-4 py-3.5 text-zinc-700">{claim.patientInitials}</td>
                      <td className="px-4 py-3.5 text-zinc-500">{formatDate(claim.serviceDate, true)}</td>
                      <td className="px-4 py-3.5">
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-amber-50 text-amber-700">
                          {FLAG_REASON_LABELS[claim.reason] || claim.reason}
                        </span>
                      </td>
                      <td className="px-6 py-3.5 text-right font-medium text-zinc-500 tabular-nums">{formatCurrency(claim.amount)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>

          {/* Footer CTA */}
          {batch.status === 'offer_ready' && offer && (
            <div className="px-6 py-4 border-t border-zinc-100 flex justify-end">
              <Link href={`/offers/${offer.offerId}`}>
                <Button>
                  Review Advance Offer
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          )}
        </FrostedCard>
      )}
    </PageTransition>
  );
}
