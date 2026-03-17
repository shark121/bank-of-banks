import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number, compact = false): string {
  if (compact) {
    if (amount >= 1_000_000) return `$${(amount / 1_000_000).toFixed(1)}M`;
    if (amount >= 1_000) return `$${(amount / 1_000).toFixed(0)}K`;
    return `$${amount.toFixed(0)}`;
  }
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDate(iso: string, short = false): string {
  const date = new Date(iso);
  if (short) {
    return new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric' }).format(date);
  }
  return new Intl.DateTimeFormat('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }).format(date);
}

export function formatDateTime(iso: string): string {
  const date = new Date(iso);
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).format(date);
}

export function formatPercent(decimal: number, precision = 0): string {
  return `${(decimal * 100).toFixed(precision)}%`;
}

export function formatEta(hours: number): string {
  if (hours < 1) return 'Under 1 hour';
  if (hours <= 4) return `~${hours} hours`;
  if (hours <= 8) return 'Same day';
  if (hours <= 28) return '~1 business day';
  return `~${Math.ceil(hours / 24)} days`;
}

export function formatClaimId(id: string): string {
  return id.toUpperCase();
}

export function formatDSO(days: number): string {
  return `${days} days`;
}

export function getTimeUntil(iso: string): { hours: number; minutes: number; expired: boolean } {
  const now = new Date('2026-03-16T20:00:00Z').getTime();
  const target = new Date(iso).getTime();
  const diff = target - now;
  if (diff <= 0) return { hours: 0, minutes: 0, expired: true };
  const hours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  return { hours, minutes, expired: false };
}
