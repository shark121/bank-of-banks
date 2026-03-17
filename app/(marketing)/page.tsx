'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Clock, Shield, Percent, ArrowRight, CheckCircle, TrendingUp, Zap } from 'lucide-react';
import Button from '@/components/ui/Button';
import FrostedCard from '@/components/ui/FrostedCard';
import { useReducedMotion } from '@/hooks/useReducedMotion';

const stagger = {
  container: { animate: { transition: { staggerChildren: 0.1 } } },
  item: {
    initial: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] as [number, number, number, number] } },
  },
};

export default function LandingPage() {
  const reduced = useReducedMotion();

  return (
    <div>
      {/* Hero */}
      <section className="relative pt-32 pb-24 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-50/60 via-white to-white pointer-events-none" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-[#0071e3]/[0.04] rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-4xl mx-auto text-center">
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] as [number, number, number, number] }}
          >
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0071e3]/10 text-[#0071e3] text-xs font-medium mb-6">
              <Zap className="w-3 h-3" />
              Built for independent pharmacies
            </span>
          </motion.div>

          <motion.h1
            className="text-5xl sm:text-6xl font-semibold tracking-[-0.03em] text-zinc-900 leading-[1.08] mb-6"
            initial={reduced ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.4, 0, 0.2, 1] as [number, number, number, number] }}
          >
            Get paid today.<br />
            <span className="text-[#0071e3]">Not in 38 days.</span>
          </motion.h1>

          <motion.p
            className="text-lg text-zinc-500 max-w-xl mx-auto mb-10 leading-relaxed"
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.4, 0, 0.2, 1] as [number, number, number, number] }}
          >
            Upload your insurance claim batch, receive a funding offer within minutes, and have cash in your account in as little as 4 hours.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-3"
            initial={reduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: [0.4, 0, 0.2, 1] as [number, number, number, number] }}
          >
            <Link href="/demo">
              <Button size="lg" className="w-full sm:w-auto">
                See the demo
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
            <a href="#how-it-works">
              <Button size="lg" variant="ghost" className="w-full sm:w-auto text-zinc-600">
                How it works
              </Button>
            </a>
          </motion.div>

          {/* Floating offer card mockup */}
          <motion.div
            className="mt-20 mx-auto max-w-sm"
            initial={reduced ? false : { opacity: 0, y: 32, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.45, ease: [0.4, 0, 0.2, 1] as [number, number, number, number] }}
          >
            <FrostedCard elevated className="p-6 text-left">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-xs text-zinc-400 font-medium">Advance offer ready</p>
                  <p className="text-xs text-zinc-300">CVS Caremark · 89 claims</p>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-[#0071e3]/10 text-[#0071e3] text-xs font-medium">Available</span>
              </div>
              <p className="text-3xl font-semibold tracking-tight text-zinc-900 mb-1">$30,498</p>
              <p className="text-sm text-zinc-400 mb-5">87% advance · 2.2% fee · net to account</p>
              <div className="space-y-2">
                {[
                  ['Eligible claims', '$35,844'],
                  ['Advance rate', '87%'],
                  ['Fee (2.2%)', '-$686'],
                  ['You receive', '$30,498'],
                ].map(([label, val]) => (
                  <div key={label} className="flex justify-between text-sm">
                    <span className="text-zinc-400">{label}</span>
                    <span className={label === 'You receive' ? 'text-zinc-900 font-semibold' : 'text-zinc-600'}>{val}</span>
                  </div>
                ))}
              </div>
              <div className="mt-5 h-10 rounded-xl bg-[#0071e3] flex items-center justify-center">
                <span className="text-white text-sm font-medium">Accept Offer</span>
              </div>
            </FrostedCard>
          </motion.div>
        </div>
      </section>

      {/* Social proof */}
      <section className="py-12 border-y border-zinc-100">
        <div className="max-w-4xl mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
            {[
              { stat: '400+', label: 'Pharmacies funded' },
              { stat: '$28M+', label: 'Total capital advanced' },
              { stat: '~4 hrs', label: 'Average disbursement' },
            ].map(({ stat, label }) => (
              <div key={stat}>
                <p className="text-3xl font-semibold tracking-tight text-zinc-900">{stat}</p>
                <p className="text-sm text-zinc-400 mt-1">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Value props */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-semibold tracking-tight text-zinc-900 mb-3">
              Designed around your reality
            </h2>
            <p className="text-zinc-400 max-w-md mx-auto text-sm">
              No credit checks, no long forms, no waiting weeks. Just clean capital against claims you&apos;ve already earned.
            </p>
          </div>
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-3 gap-6"
            variants={stagger.container}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            {[
              {
                icon: Clock,
                title: 'Same-day funding',
                desc: 'Funds typically arrive within 4 hours of accepting your offer. No overnight waits.',
                color: 'text-[#0071e3] bg-[#0071e3]/10',
              },
              {
                icon: Shield,
                title: 'No credit check',
                desc: "We advance against verified insurance claims — your pharmacy's track record, not a FICO score.",
                color: 'text-[#34c759] bg-[#34c759]/10',
              },
              {
                icon: Percent,
                title: 'Simple flat fee',
                desc: 'A single transparent fee of 2–5% per cycle. No hidden costs, no compounding interest.',
                color: 'text-[#ff9f0a] bg-[#ff9f0a]/10',
              },
            ].map(({ icon: Icon, title, desc, color }) => (
              <motion.div key={title} variants={reduced ? {} : stagger.item}>
                <FrostedCard className="p-6 h-full">
                  <div className={`w-10 h-10 rounded-xl ${color} flex items-center justify-center mb-4`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-semibold text-zinc-900 mb-2">{title}</h3>
                  <p className="text-sm text-zinc-500 leading-relaxed">{desc}</p>
                </FrostedCard>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="py-24 px-6 bg-zinc-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-semibold tracking-tight text-zinc-900 mb-3">How it works</h2>
            <p className="text-zinc-400 text-sm">From upload to funded in four simple steps.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { num: '01', icon: TrendingUp, title: 'Upload your batch', desc: 'Drop a CSV of your insurance claims — takes under 30 seconds.' },
              { num: '02', icon: CheckCircle, title: 'We verify eligibility', desc: 'Claims are split into eligible and flagged within minutes.' },
              { num: '03', icon: Zap, title: 'Review your offer', desc: 'See your advance amount, rate, and fee clearly laid out.' },
              { num: '04', icon: Clock, title: 'Funds hit your account', desc: 'Accept and watch the money arrive — usually same day.' },
            ].map(({ num, icon: Icon, title, desc }) => (
              <div key={num} className="text-center">
                <div className="w-12 h-12 rounded-2xl bg-white shadow-[0_2px_12px_rgba(0,0,0,0.08)] flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-5 h-5 text-[#0071e3]" />
                </div>
                <div className="text-xs font-mono text-zinc-300 mb-1">{num}</div>
                <h3 className="font-semibold text-zinc-900 text-sm mb-1.5">{title}</h3>
                <p className="text-xs text-zinc-400 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-semibold tracking-tight text-zinc-900 mb-4">
            Ready to see what you&apos;re owed — today?
          </h2>
          <p className="text-zinc-400 mb-8 text-sm">
            The demo takes 2 minutes. No signup, no commitment.
          </p>
          <Link href="/demo">
            <Button size="lg">
              Enter the demo
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-100 py-10 px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-400">
          <p>© 2026 RxAdvance. Demo purposes only — not a licensed lending product.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-zinc-600 transition-colors">Privacy</a>
            <a href="#" className="hover:text-zinc-600 transition-colors">Terms</a>
            <a href="#" className="hover:text-zinc-600 transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
