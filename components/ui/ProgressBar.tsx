'use client';
import { motion } from 'framer-motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { cn } from '@/lib/utils';

interface ProgressBarProps {
  value: number; // 0-100
  color?: 'blue' | 'green' | 'amber';
  className?: string;
  showLabel?: boolean;
}

export default function ProgressBar({ value, color = 'blue', className, showLabel }: ProgressBarProps) {
  const reduced = useReducedMotion();

  const colors = {
    blue: 'bg-[#0071e3]',
    green: 'bg-[#34c759]',
    amber: 'bg-[#ff9f0a]',
  };

  return (
    <div className={cn('relative', className)}>
      <div className="h-2 w-full bg-zinc-100 rounded-full overflow-hidden">
        <motion.div
          className={cn('h-full rounded-full', colors[color])}
          initial={{ width: 0 }}
          animate={{ width: `${Math.min(100, Math.max(0, value))}%` }}
          transition={reduced ? { duration: 0 } : { duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
        />
      </div>
      {showLabel && (
        <span className="text-xs text-zinc-500 mt-1 block">{value.toFixed(0)}%</span>
      )}
    </div>
  );
}
