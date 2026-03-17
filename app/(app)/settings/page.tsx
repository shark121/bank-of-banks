'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Building2, CreditCard, Bell, CheckCircle } from 'lucide-react';
import PageHeader from '@/components/layout/PageHeader';
import PageTransition from '@/components/layout/PageTransition';
import FrostedCard from '@/components/ui/FrostedCard';
import Button from '@/components/ui/Button';
import { PHARMACY } from '@/lib/data';
import { useReducedMotion } from '@/hooks/useReducedMotion';

const stagger = {
  container: { animate: { transition: { staggerChildren: 0.1 } } },
  item: {
    initial: { opacity: 0, y: 12 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.4, 0, 0.2, 1] as [number, number, number, number] } },
  },
};

function Toggle({ on, onChange }: { on: boolean; onChange: () => void }) {
  return (
    <button
      onClick={onChange}
      role="switch"
      aria-checked={on}
      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 ${on ? 'bg-[#0071e3]' : 'bg-zinc-200'}`}
    >
      <span
        className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-sm transition-transform duration-200 ${on ? 'translate-x-6' : 'translate-x-1'}`}
      />
    </button>
  );
}

const PROFILE_FIELDS = [
  { label: 'Business Name', value: PHARMACY.businessName },
  { label: 'NPI Number', value: PHARMACY.npi },
  { label: 'State', value: PHARMACY.state },
  { label: 'Number of Locations', value: `${PHARMACY.locations}` },
  { label: 'Contact Email', value: PHARMACY.contactEmail },
  { label: 'Average DSO', value: `${PHARMACY.avgDSO} days` },
];

export default function SettingsPage() {
  const reduced = useReducedMotion();
  const [notifications, setNotifications] = useState({
    batchVerified: true,
    offerAvailable: true,
    fundsDisbursed: true,
    weeklySummary: false,
  });

  const toggle = (key: keyof typeof notifications) => {
    setNotifications((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const notifItems = [
    { key: 'batchVerified' as const, label: 'New batch verified', desc: 'When claim verification is complete' },
    { key: 'offerAvailable' as const, label: 'Offer available', desc: 'When a new advance offer is ready' },
    { key: 'fundsDisbursed' as const, label: 'Funds disbursed', desc: 'When an ACH transfer is initiated' },
    { key: 'weeklySummary' as const, label: 'Weekly summary', desc: 'A digest of activity and metrics' },
  ];

  return (
    <PageTransition>
      <PageHeader title="Settings" subtitle="Manage your pharmacy profile and preferences." />

      <motion.div
        className="max-w-2xl space-y-6"
        variants={stagger.container}
        initial="initial"
        animate="animate"
      >
        {/* Business profile */}
        <motion.div variants={reduced ? {} : stagger.item}>
          <FrostedCard>
            <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-100">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-zinc-100 flex items-center justify-center">
                  <Building2 className="w-4 h-4 text-zinc-500" />
                </div>
                <h2 className="font-semibold text-zinc-900 text-sm">Business Profile</h2>
              </div>
              <Button
                variant="secondary"
                size="sm"
                disabled
                title="Contact support to update"
              >
                Edit Profile
              </Button>
            </div>
            <div className="divide-y divide-zinc-50">
              {PROFILE_FIELDS.map(({ label, value }) => (
                <div key={label} className="flex justify-between items-center px-6 py-3.5">
                  <span className="text-sm text-zinc-400">{label}</span>
                  <span className="text-sm font-medium text-zinc-700">{value}</span>
                </div>
              ))}
            </div>
          </FrostedCard>
        </motion.div>

        {/* Bank account */}
        <motion.div variants={reduced ? {} : stagger.item}>
          <FrostedCard>
            <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-100">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-zinc-100 flex items-center justify-center">
                  <CreditCard className="w-4 h-4 text-zinc-500" />
                </div>
                <h2 className="font-semibold text-zinc-900 text-sm">Bank Account</h2>
              </div>
              <Button
                variant="secondary"
                size="sm"
                disabled
                title="Contact support to update"
              >
                Update Account
              </Button>
            </div>
            <div className="p-6">
              <div className="flex items-center gap-4 p-4 rounded-xl bg-zinc-50 border border-zinc-100">
                <div className="w-10 h-10 rounded-xl bg-white border border-zinc-200 flex items-center justify-center shadow-sm">
                  <Building2 className="w-5 h-5 text-zinc-400" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-zinc-900">Checking Account</p>
                  <p className="text-xs text-zinc-400 mt-0.5">
                    Routing ****{PHARMACY.routingLast4} · Account ****{PHARMACY.accountLast4}
                  </p>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle className="w-4 h-4 text-[#34c759]" />
                  <span className="text-xs font-medium text-[#34c759]">Verified</span>
                </div>
              </div>
            </div>
          </FrostedCard>
        </motion.div>

        {/* Notifications */}
        <motion.div variants={reduced ? {} : stagger.item}>
          <FrostedCard>
            <div className="flex items-center gap-3 px-6 py-4 border-b border-zinc-100">
              <div className="w-8 h-8 rounded-xl bg-zinc-100 flex items-center justify-center">
                <Bell className="w-4 h-4 text-zinc-500" />
              </div>
              <h2 className="font-semibold text-zinc-900 text-sm">Notification Preferences</h2>
            </div>
            <div className="divide-y divide-zinc-50">
              {notifItems.map(({ key, label, desc }) => (
                <div key={key} className="flex items-center justify-between px-6 py-4">
                  <div>
                    <p className="text-sm font-medium text-zinc-700">{label}</p>
                    <p className="text-xs text-zinc-400 mt-0.5">{desc}</p>
                  </div>
                  <Toggle on={notifications[key]} onChange={() => toggle(key)} />
                </div>
              ))}
            </div>
          </FrostedCard>
        </motion.div>
      </motion.div>
    </PageTransition>
  );
}
