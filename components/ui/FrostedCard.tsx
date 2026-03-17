import { cn } from '@/lib/utils';
import { HTMLAttributes } from 'react';

interface FrostedCardProps extends HTMLAttributes<HTMLDivElement> {
  elevated?: boolean;
  glass?: boolean;
}

export default function FrostedCard({ className, elevated, glass, children, ...props }: FrostedCardProps) {
  return (
    <div
      className={cn(
        'rounded-2xl border border-black/[0.06]',
        glass
          ? 'bg-white/80 backdrop-blur-xl'
          : 'bg-white',
        elevated
          ? 'shadow-[0_8px_48px_rgba(0,0,0,0.12),0_2px_8px_rgba(0,0,0,0.06)]'
          : 'shadow-[0_4px_32px_rgba(0,0,0,0.08),0_1px_4px_rgba(0,0,0,0.04)]',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
