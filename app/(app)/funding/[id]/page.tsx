'use client';
import { useState } from 'react';
import { useParams, notFound } from 'next/navigation';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { CheckCircle, Clock, Building2, DollarSign, ArrowRight, ChevronDown } from 'lucide-react';
import PageTransition from '@/components/layout/PageTransition';
import FrostedCard from '@/components/ui/FrostedCard';
import { getOfferById, getFundingEventsByOfferId, getBatchById } from '@/lib/data';
import { formatCurrency, formatDateTime, formatPercent } from '@/lib/utils';
import { FundingEvent } from '@/lib/types';
import { cn } from '@/lib/utils';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { PHARMACY } from '@/lib/data';

const ICON_MAP = {
  check: CheckCircle,
  clock: Clock,
  bank: Building2,
  dollar: DollarSign,
};

function TimelineStep({ event, index, reduced }: { event: FundingEvent; index: number; reduced: boolean }) {
  const Icon = ICON_MAP[event.iconType];

  return (
    <motion.div
      className="flex gap-4"
      initial={reduced ? false : { opacity: 0, x: -12 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.12, duration: 0.4, ease: [0.4, 0, 0.2, 1] as [number, number, number, number] }}
    >
      {/* Icon + rail */}
      <div className="flex flex-col items-center">
        <div
          className={cn(
            'w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 z-10',
            event.status === 'complete' && 'bg-[#34c759] text-white',
            event.status === 'active' && 'bg-[#0071e3] text-white',
            event.status === 'pending' && 'bg-zinc-100 text-zinc-300'
          )}
        >
          {event.status === 'active' ? (
            <motion.div
              animate={reduced ? {} : { scale: [1, 1.15, 1] }}
              transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
              className="w-2.5 h-2.5 rounded-full bg-white"
            />
          ) : (
            <Icon className="w-4 h-4" />
          )}
        </div>
        {/* Rail line */}
        {index < 4 && (
          <div className={cn('w-px flex-1 mt-1', event.status === 'complete' ? 'bg-[#34c759]/30' : 'bg-zinc-100')} style={{ minHeight: '32px' }} />
        )}
      </div>

      {/* Content */}
      <div className="pb-8 flex-1">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className={cn('font-medium text-sm', event.status === 'pending' ? 'text-zinc-400' : 'text-zinc-900')}>
              {event.label}
              {event.status === 'active' && (
                <span className="ml-2 text-xs font-medium text-[#0071e3] bg-[#0071e3]/10 px-1.5 py-0.5 rounded-full">In progress</span>
              )}
            </p>
            <p className="text-xs text-zinc-400 mt-0.5">{event.description}</p>
          </div>
          <span className="text-xs text-zinc-300 flex-shrink-0">{event.status === 'pending' ? `Est. ${formatDateTime(event.timestamp)}` : formatDateTime(event.timestamp)}</span>
        </div>
      </div>
    </motion.div>
  );
}

const FAQ = [
  {
    q: 'When will I see the funds?',
    a: 'ACH transfers typically settle within 4 hours of initiation on business days. You can expect the deposit to appear in your account by the estimated time shown above.',
  },
  {
    q: 'What if the payer pays early?',
    a: 'If the insurer reimburses the claims before the expected date, those funds flow directly to RxAdvance to repay the advance. Your pharmacy owes nothing additional.',
  },
  {
    q: 'How is the fee calculated?',
    a: `The fee is a flat percentage of your advance amount — in this case ${formatPercent(0.022)} of the eligible claim total. There are no compounding interest charges or hidden fees.`,
  },
];

export default function FundingPage() {
  const params = useParams();
  const offer = getOfferById(params.id as string);
  const reduced = useReducedMotion();
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  if (!offer) return notFound();

  const events = getFundingEventsByOfferId(offer.offerId);
  const batch = getBatchById(offer.batchId);

  return (
    <PageTransition>
      <div className="max-w-lg mx-auto">
        {/* Confirmation header */}
        <motion.div
          className="text-center mb-10"
          initial={reduced ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] as [number, number, number, number] }}
        >
          <motion.div
            className="w-20 h-20 rounded-full bg-[#34c759]/10 flex items-center justify-center mx-auto mb-5"
            initial={reduced ? false : { scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 180, damping: 18, delay: 0.1 }}
          >
            <CheckCircle className="w-10 h-10 text-[#34c759]" />
          </motion.div>
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 mb-2">Offer Accepted</h1>
          <p className="text-zinc-400 text-sm">
            Funds are on their way to {PHARMACY.businessName}
          </p>
          <p className="text-xs text-zinc-300 mt-1">Account ending ****{PHARMACY.accountLast4}</p>
        </motion.div>

        {/* Summary card */}
        <FrostedCard className="p-5 mb-6">
          <div className="grid grid-cols-3 divide-x divide-zinc-100">
            {[
              { label: 'Advance', value: formatCurrency(offer.advanceAmount) },
              { label: 'Fee', value: formatCurrency(offer.feeAmount) },
              { label: 'Net received', value: formatCurrency(offer.netAmount) },
            ].map(({ label, value }) => (
              <div key={label} className="text-center px-4">
                <p className="text-xs text-zinc-400 mb-1">{label}</p>
                <p className="font-semibold text-zinc-900 text-sm tabular-nums">{value}</p>
              </div>
            ))}
          </div>
        </FrostedCard>

        {/* Timeline */}
        <FrostedCard className="p-6 mb-6">
          <h2 className="font-semibold text-zinc-900 text-sm mb-6">Funding Timeline</h2>
          <div>
            {events.map((event, i) => (
              <TimelineStep key={event.id} event={event} index={i} reduced={reduced} />
            ))}
          </div>
        </FrostedCard>

        {/* FAQ */}
        <FrostedCard className="overflow-hidden mb-8">
          <div className="px-6 py-4 border-b border-zinc-100">
            <h2 className="font-semibold text-zinc-900 text-sm">Frequently Asked Questions</h2>
          </div>
          <div className="divide-y divide-zinc-100">
            {FAQ.map((item, i) => (
              <div key={i}>
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between px-6 py-4 text-left hover:bg-zinc-50 transition-colors"
                >
                  <span className="text-sm font-medium text-zinc-700">{item.q}</span>
                  <ChevronDown className={cn('w-4 h-4 text-zinc-300 transition-transform flex-shrink-0', openFaq === i ? 'rotate-180' : '')} />
                </button>
                {openFaq === i && (
                  <div className="px-6 pb-4">
                    <p className="text-sm text-zinc-500 leading-relaxed">{item.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </FrostedCard>

        <div className="text-center">
          <Link href="/dashboard" className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0071e3] hover:underline">
            Back to Dashboard
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </PageTransition>
  );
}
