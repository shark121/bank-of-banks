'use client';
import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { notFound } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { CheckCircle, Clock, ArrowLeft } from 'lucide-react';
import PageTransition from '@/components/layout/PageTransition';
import FrostedCard from '@/components/ui/FrostedCard';
import Button from '@/components/ui/Button';
import { getOfferById, getBatchById } from '@/lib/data';
import { formatCurrency, formatPercent, formatEta, getTimeUntil } from '@/lib/utils';

function CountdownTimer({ expiresAt }: { expiresAt: string }) {
  const [time, setTime] = useState(getTimeUntil(expiresAt));

  useEffect(() => {
    const id = setInterval(() => setTime(getTimeUntil(expiresAt)), 60000);
    return () => clearInterval(id);
  }, [expiresAt]);

  if (time.expired) return <span className="text-[#ff3b30]">Expired</span>;
  return (
    <span>
      Expires in {time.hours}h {time.minutes}m
    </span>
  );
}

export default function OfferPage() {
  const params = useParams();
  const router = useRouter();
  const offer = getOfferById(params.id as string);
  const [accepting, setAccepting] = useState(false);
  const [accepted, setAccepted] = useState(false);

  if (!offer) return notFound();

  const batch = getBatchById(offer.batchId);

  const handleAccept = () => {
    setAccepting(true);
    setTimeout(() => {
      setAccepted(true);
      setTimeout(() => {
        router.push(`/funding/${offer.offerId}`);
      }, 2000);
    }, 1500);
  };

  return (
    <PageTransition>
      <div className="max-w-lg mx-auto">
        <Link
          href={`/batches/${offer.batchId}`}
          className="inline-flex items-center gap-1.5 text-sm text-zinc-400 hover:text-zinc-600 transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to {offer.batchId.toUpperCase()}
        </Link>

        <AnimatePresence mode="wait">
          {!accepted ? (
            <motion.div key="offer" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.98 }} transition={{ duration: 0.3 }}>
              <FrostedCard elevated className="overflow-hidden">
                {/* Header */}
                <div className="px-8 pt-8 pb-6 border-b border-zinc-100">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-medium text-zinc-400 uppercase tracking-wide mb-1">Advance Offer</p>
                      <h1 className="text-2xl font-semibold tracking-tight text-zinc-900">{batch?.payerName ?? offer.batchId}</h1>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-zinc-400 bg-zinc-50 rounded-lg px-3 py-1.5 flex-shrink-0">
                      <Clock className="w-3.5 h-3.5" />
                      <CountdownTimer expiresAt={offer.expiresAt} />
                    </div>
                  </div>
                </div>

                {/* Main number */}
                <div className="px-8 py-8 border-b border-zinc-100">
                  <p className="text-xs text-zinc-400 mb-2">You receive</p>
                  <p className="text-5xl font-semibold tracking-[-0.03em] text-zinc-900 mb-1">
                    {formatCurrency(offer.netAmount)}
                  </p>
                  <p className="text-sm text-zinc-400">
                    {formatEta(offer.disbursementEtaHours)} after acceptance
                  </p>
                </div>

                {/* Fee breakdown */}
                <div className="px-8 py-6 border-b border-zinc-100 space-y-3">
                  {[
                    { label: 'Eligible claims', value: batch ? formatCurrency(batch.eligibleAmount) : '—', muted: false },
                    { label: `Advance rate (${formatPercent(offer.advanceRate)})`, value: formatCurrency(offer.advanceAmount), muted: false },
                    { label: `Fee (${formatPercent(offer.feePercent)})`, value: `−${formatCurrency(offer.feeAmount)}`, muted: true },
                  ].map(({ label, value, muted }) => (
                    <div key={label} className="flex justify-between text-sm">
                      <span className="text-zinc-400">{label}</span>
                      <span className={muted ? 'text-zinc-400' : 'text-zinc-700 font-medium'}>{value}</span>
                    </div>
                  ))}
                  <div className="flex justify-between text-sm pt-3 border-t border-zinc-100">
                    <span className="font-semibold text-zinc-900">Net to account</span>
                    <span className="font-semibold text-zinc-900">{formatCurrency(offer.netAmount)}</span>
                  </div>
                </div>

                {/* Note */}
                <div className="px-8 py-5 bg-zinc-50/50 border-b border-zinc-100">
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    When {batch?.payerName ?? 'the payer'} reimburses the claims, they repay RxAdvance directly. Nothing further is owed by your pharmacy.
                  </p>
                </div>

                {/* CTA */}
                <div className="px-8 py-6">
                  <p className="text-xs text-zinc-400 text-center mb-4">
                    By accepting, you agree to the advance terms and authorize the ACH transfer.
                  </p>
                  <Button
                    onClick={handleAccept}
                    loading={accepting}
                    size="lg"
                    className="w-full"
                  >
                    {accepting ? 'Processing...' : 'Accept Offer'}
                  </Button>
                  <div className="text-center mt-4">
                    <Link href="/dashboard" className="text-sm text-zinc-400 hover:text-zinc-600 transition-colors">
                      Decline this offer
                    </Link>
                  </div>
                </div>
              </FrostedCard>
            </motion.div>
          ) : (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] as [number, number, number, number] }}
              className="text-center py-16"
            >
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 200, damping: 20 }}
                className="w-20 h-20 rounded-full bg-[#34c759]/10 flex items-center justify-center mx-auto mb-6"
              >
                <CheckCircle className="w-10 h-10 text-[#34c759]" />
              </motion.div>
              <h2 className="text-2xl font-semibold tracking-tight text-zinc-900 mb-2">Offer Accepted!</h2>
              <p className="text-zinc-400 text-sm">Setting up your funding timeline...</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </PageTransition>
  );
}
