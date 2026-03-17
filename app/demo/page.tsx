'use client';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { MapPin, Building2, Activity, ArrowRight, Pill } from 'lucide-react';
import Button from '@/components/ui/Button';
import FrostedCard from '@/components/ui/FrostedCard';
import { PHARMACY } from '@/lib/data';
import { formatCurrency } from '@/lib/utils';
import { APP_NAME } from '@/lib/constants';
import Link from 'next/link';

export default function DemoPage() {
  const router = useRouter();

  const enter = () => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('demo_active', 'true');
      localStorage.setItem('demo_pharmacy_id', PHARMACY.id);
    }
    router.push('/dashboard');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-zinc-50 to-white flex flex-col">
      {/* Minimal nav */}
      <nav className="px-6 h-16 flex items-center justify-between border-b border-zinc-100">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-[#0071e3] flex items-center justify-center">
            <Pill className="w-4 h-4 text-white" />
          </div>
          <span className="font-semibold text-zinc-900 tracking-tight">{APP_NAME}</span>
        </Link>
        <span className="text-xs px-2.5 py-1 rounded-full bg-amber-50 text-amber-600 font-medium">Demo Mode</span>
      </nav>

      <div className="flex-1 flex items-center justify-center p-6">
        <motion.div
          className="w-full max-w-md"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] as [number, number, number, number] }}
        >
          <div className="text-center mb-8">
            <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 mb-2">
              Experience {APP_NAME}
            </h1>
            <p className="text-zinc-400 text-sm">
              You&apos;re about to explore a fully interactive demo for a Texas pharmacy.
            </p>
          </div>

          <FrostedCard elevated className="p-6 mb-4">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-[#0071e3]/10 flex items-center justify-center">
                <span className="text-lg font-semibold text-[#0071e3]">SC</span>
              </div>
              <div>
                <p className="font-semibold text-zinc-900">{PHARMACY.businessName}</p>
                <p className="text-sm text-zinc-400">NPI · {PHARMACY.npi}</p>
              </div>
            </div>

            <div className="space-y-3">
              {[
                { icon: MapPin, label: 'Location', value: `${PHARMACY.state}` },
                { icon: Building2, label: 'Locations', value: `${PHARMACY.locations} pharmacies` },
                { icon: Activity, label: 'Avg monthly claims', value: formatCurrency(PHARMACY.avgMonthlyClaims) },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5 text-sm text-zinc-400">
                    <Icon className="w-4 h-4" />
                    {label}
                  </div>
                  <span className="text-sm font-medium text-zinc-700">{value}</span>
                </div>
              ))}
            </div>
          </FrostedCard>

          <Button onClick={enter} size="lg" className="w-full">
            Enter Dashboard
            <ArrowRight className="w-4 h-4" />
          </Button>

          <p className="text-center text-xs text-zinc-300 mt-4">
            No account required · Demo data only
          </p>
        </motion.div>
      </div>
    </div>
  );
}
