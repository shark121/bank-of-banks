'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Upload, TrendingDown } from 'lucide-react';
import PageHeader from '@/components/layout/PageHeader';
import PageTransition from '@/components/layout/PageTransition';
import MetricTile from '@/components/ui/MetricTile';
import StatusBadge from '@/components/ui/StatusBadge';
import FrostedCard from '@/components/ui/FrostedCard';
import Button from '@/components/ui/Button';
import { BATCHES, OFFERS, PHARMACY } from '@/lib/data';
import { formatCurrency, formatDate, formatPercent } from '@/lib/utils';
import { BATCH_STATUS_LABELS, INDUSTRY_AVG_DSO } from '@/lib/constants';
import { useReducedMotion } from '@/hooks/useReducedMotion';

const stagger = {
  container: {
    animate: { transition: { staggerChildren: 0.07 } },
  },
  item: {
    initial: { opacity: 0, y: 12 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.4, 0, 0.2, 1] as [number, number, number, number] } },
  },
};

export default function DashboardPage() {
  const reduced = useReducedMotion();
  const activeOffer = OFFERS.find((o) => o.status === 'available');
  const fundedThisMonth = BATCHES.filter((b) => b.status === 'funded').reduce((s, b) => s + b.eligibleAmount, 0);
  const pendingAdvance = activeOffer?.netAmount ?? 0;

  return (
    <PageTransition>
      <PageHeader
        title="Dashboard"
        subtitle={`${PHARMACY.businessName} · ${PHARMACY.state}`}
        action={
          <Link href="/batches/new">
            <Button size="sm">
              <Upload className="w-4 h-4" />
              Upload Batch
            </Button>
          </Link>
        }
      />

      {/* Metric tiles */}
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8"
        variants={stagger.container}
        initial="initial"
        animate="animate"
      >
        <motion.div variants={reduced ? {} : stagger.item}>
          <MetricTile
            label="Funded This Month"
            value={fundedThisMonth}
            formatter={formatCurrency}
            hint="From 1 completed advance"
            hintColor="green"
          />
        </motion.div>
        <motion.div variants={reduced ? {} : stagger.item}>
          <MetricTile
            label="Pending Advance"
            value={pendingAdvance}
            formatter={formatCurrency}
            hint="Offer ready to accept"
            hintColor="default"
          />
        </motion.div>
        <motion.div variants={reduced ? {} : stagger.item}>
          <MetricTile
            label="Avg Days to Pay (DSO)"
            value={PHARMACY.avgDSO}
            formatter={(n) => `${n} days`}
            hint={`${INDUSTRY_AVG_DSO - PHARMACY.avgDSO} days faster than industry avg`}
            hintColor="green"
          />
        </motion.div>
      </motion.div>

      {/* Active offer banner */}
      {activeOffer && (
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.28 }}
          className="mb-8"
        >
          <FrostedCard className="p-5 border-[#0071e3]/20 bg-gradient-to-r from-[#0071e3]/[0.03] to-white">
            <div className="flex items-center justify-between gap-4 flex-wrap">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#0071e3]/10 flex items-center justify-center flex-shrink-0">
                  <TrendingDown className="w-5 h-5 text-[#0071e3]" />
                </div>
                <div>
                  <p className="font-medium text-zinc-900 text-sm">Advance offer ready to review</p>
                  <p className="text-xs text-zinc-400 mt-0.5">
                    {formatCurrency(activeOffer.netAmount)} net · {formatPercent(activeOffer.advanceRate)} advance · {formatPercent(activeOffer.feePercent)} fee
                  </p>
                </div>
              </div>
              <Link href={`/offers/${activeOffer.offerId}`}>
                <Button size="sm">
                  Review Offer
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </FrostedCard>
        </motion.div>
      )}

      {/* Recent batches */}
      <motion.div
        initial={reduced ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.35 }}
      >
        <FrostedCard>
          <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-100">
            <h2 className="font-semibold text-zinc-900">Recent Batches</h2>
            <Link href="/batches/new">
              <Button variant="ghost" size="sm">
                <Upload className="w-3.5 h-3.5" />
                New Upload
              </Button>
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-zinc-100">
                  <th className="text-left px-6 py-3 text-xs font-medium text-zinc-400 uppercase tracking-wide">Batch</th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-zinc-400 uppercase tracking-wide">Payer</th>
                  <th className="text-right px-4 py-3 text-xs font-medium text-zinc-400 uppercase tracking-wide">Claims</th>
                  <th className="text-right px-4 py-3 text-xs font-medium text-zinc-400 uppercase tracking-wide">Gross</th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-zinc-400 uppercase tracking-wide">Status</th>
                  <th className="text-right px-6 py-3 text-xs font-medium text-zinc-400 uppercase tracking-wide">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-50">
                {BATCHES.map((batch) => (
                  <tr key={batch.batchId} className="hover:bg-zinc-50/50 transition-colors">
                    <td className="px-6 py-4">
                      <p className="font-medium text-zinc-900 font-mono text-xs">{batch.batchId.toUpperCase()}</p>
                      <p className="text-xs text-zinc-400 mt-0.5">{formatDate(batch.uploadedAt, true)}</p>
                    </td>
                    <td className="px-4 py-4 text-zinc-600">{batch.payerName}</td>
                    <td className="px-4 py-4 text-right text-zinc-600 tabular-nums">{batch.claimCount}</td>
                    <td className="px-4 py-4 text-right font-medium text-zinc-900 tabular-nums">
                      {formatCurrency(batch.grossAmount)}
                    </td>
                    <td className="px-4 py-4">
                      <StatusBadge status={batch.status} />
                    </td>
                    <td className="px-6 py-4 text-right">
                      {batch.status === 'verifying' ? (
                        <span className="text-xs text-zinc-400 flex items-center justify-end gap-1.5">
                          <svg className="animate-spin w-3.5 h-3.5" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                          </svg>
                          Processing
                        </span>
                      ) : batch.status === 'uploaded' ? (
                        <span className="text-xs text-zinc-300">—</span>
                      ) : (
                        <Link href={`/batches/${batch.batchId}`} className="text-xs font-medium text-[#0071e3] hover:underline">
                          {batch.status === 'offer_ready' ? 'View Offer' : 'View Results'}
                        </Link>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </FrostedCard>
      </motion.div>

      {/* DSO comparison */}
      <motion.div
        className="mt-6"
        initial={reduced ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.42 }}
      >
        <FrostedCard className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold text-zinc-900 text-sm">Days Sales Outstanding (DSO)</h3>
              <p className="text-xs text-zinc-400 mt-0.5">Your average vs. industry benchmark</p>
            </div>
          </div>
          <div className="space-y-4">
            {[
              { label: 'Your pharmacy', days: PHARMACY.avgDSO, color: 'bg-[#0071e3]' },
              { label: 'Industry average', days: INDUSTRY_AVG_DSO, color: 'bg-zinc-200' },
            ].map(({ label, days, color }) => (
              <div key={label}>
                <div className="flex justify-between text-xs text-zinc-500 mb-1.5">
                  <span>{label}</span>
                  <span className="font-medium text-zinc-700">{days} days</span>
                </div>
                <div className="h-2 bg-zinc-100 rounded-full overflow-hidden">
                  <motion.div
                    className={`h-full rounded-full ${color}`}
                    initial={{ width: 0 }}
                    animate={{ width: `${(days / 60) * 100}%` }}
                    transition={reduced ? { duration: 0 } : { duration: 0.9, ease: [0.4, 0, 0.2, 1] as [number, number, number, number], delay: 0.5 }}
                  />
                </div>
              </div>
            ))}
          </div>
          <p className="text-xs text-[#34c759] mt-4 font-medium">
            You&apos;re {INDUSTRY_AVG_DSO - PHARMACY.avgDSO} days faster than the industry average
          </p>
        </FrostedCard>
      </motion.div>
    </PageTransition>
  );
}
