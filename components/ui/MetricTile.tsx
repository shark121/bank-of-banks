'use client';
import { cn } from '@/lib/utils';
import { useCountUp } from '@/hooks/useCountUp';
import FrostedCard from './FrostedCard';

interface MetricTileProps {
  label: string;
  value: number;
  formatter: (n: number) => string;
  hint?: string;
  hintColor?: 'green' | 'amber' | 'red' | 'default';
  className?: string;
}

export default function MetricTile({ label, value, formatter, hint, hintColor = 'default', className }: MetricTileProps) {
  const display = useCountUp(value, formatter);

  const hintColors = {
    green: 'text-[#34c759]',
    amber: 'text-[#ff9f0a]',
    red: 'text-[#ff3b30]',
    default: 'text-zinc-400',
  };

  return (
    <FrostedCard className={cn('p-6', className)}>
      <p className="text-sm text-zinc-500 font-medium mb-2">{label}</p>
      <p className="text-3xl font-semibold tracking-tight text-zinc-900 text-tabular">{display}</p>
      {hint && (
        <p className={cn('text-xs mt-1.5', hintColors[hintColor])}>{hint}</p>
      )}
    </FrostedCard>
  );
}
