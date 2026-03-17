import { cn } from '@/lib/utils';
import { BATCH_STATUS_LABELS, OFFER_STATUS_LABELS } from '@/lib/constants';
import { BatchStatus, OfferStatus } from '@/lib/types';

interface StatusBadgeProps {
  status: BatchStatus | OfferStatus | string;
  className?: string;
}

export default function StatusBadge({ status, className }: StatusBadgeProps) {
  const label =
    BATCH_STATUS_LABELS[status as BatchStatus] ||
    OFFER_STATUS_LABELS[status as OfferStatus] ||
    status;

  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium',
        `badge-${status}`,
        className
      )}
    >
      {label}
    </span>
  );
}
