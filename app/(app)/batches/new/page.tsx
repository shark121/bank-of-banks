'use client';
import { useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, FileText, CheckCircle, AlertCircle, X } from 'lucide-react';
import PageHeader from '@/components/layout/PageHeader';
import PageTransition from '@/components/layout/PageTransition';
import FrostedCard from '@/components/ui/FrostedCard';
import Button from '@/components/ui/Button';
import { useBatchUpload } from '@/hooks/useBatchUpload';
import { cn } from '@/lib/utils';

export default function NewBatchPage() {
  const { status, selectFile, analyze, reset } = useBatchUpload();
  const inputRef = useRef<HTMLInputElement>(null);

  const onDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      const file = e.dataTransfer.files[0];
      if (file) selectFile(file);
    },
    [selectFile]
  );

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) selectFile(file);
  };

  const isProcessing = status.state === 'parsing' || status.state === 'validating' || status.state === 'complete';

  return (
    <PageTransition>
      <PageHeader
        title="Upload Claim Batch"
        subtitle="Upload a CSV of insurance claims to receive a funding offer."
      />

      <div className="max-w-2xl">
        <FrostedCard className="p-8">
          <AnimatePresence mode="wait">
            {!isProcessing ? (
              <motion.div
                key="upload"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                {status.state === 'idle' ? (
                  /* Drop zone */
                  <div
                    onDrop={onDrop}
                    onDragOver={(e) => e.preventDefault()}
                    onClick={() => inputRef.current?.click()}
                    className="border-2 border-dashed border-zinc-200 rounded-xl p-12 text-center cursor-pointer hover:border-[#0071e3]/40 hover:bg-[#0071e3]/[0.02] transition-all duration-200 group"
                  >
                    <input ref={inputRef} type="file" accept=".csv" className="hidden" onChange={onFileChange} />
                    <div className="w-14 h-14 rounded-2xl bg-zinc-100 group-hover:bg-[#0071e3]/10 flex items-center justify-center mx-auto mb-4 transition-colors">
                      <Upload className="w-6 h-6 text-zinc-400 group-hover:text-[#0071e3] transition-colors" />
                    </div>
                    <p className="font-medium text-zinc-700 mb-1">Drop your CSV here</p>
                    <p className="text-sm text-zinc-400">or click to browse</p>
                    <p className="text-xs text-zinc-300 mt-4">
                      Expected columns: claim_id · payer_name · claim_amount · submitted_date · expected_reimbursement_date · claim_status
                    </p>
                  </div>
                ) : (
                  /* File selected */
                  <div>
                    <div className="flex items-center gap-4 p-4 rounded-xl bg-zinc-50 border border-zinc-100 mb-6">
                      <div className="w-10 h-10 rounded-xl bg-white shadow-sm border border-zinc-100 flex items-center justify-center">
                        <FileText className="w-5 h-5 text-zinc-400" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-zinc-900 text-sm truncate">{status.fileName}</p>
                        <p className="text-xs text-zinc-400">{status.fileSize}</p>
                      </div>
                      <button
                        onClick={reset}
                        className="p-1.5 rounded-lg hover:bg-zinc-200 text-zinc-400 transition-colors"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    {status.error && (
                      <div className="flex items-center gap-2 p-3 rounded-xl bg-red-50 border border-red-100 mb-4 text-sm text-red-600">
                        <AlertCircle className="w-4 h-4 flex-shrink-0" />
                        {status.error}
                      </div>
                    )}

                    <div className="p-3 rounded-xl bg-amber-50/60 border border-amber-100/60 mb-6">
                      <p className="text-xs text-amber-600">
                        <span className="font-medium">Demo mode:</span> We&apos;ll use sample CVS Caremark data for this demo. Your file is accepted.
                      </p>
                    </div>

                    <Button onClick={analyze} size="lg" className="w-full">
                      Analyze Batch
                    </Button>
                  </div>
                )}
              </motion.div>
            ) : (
              /* Processing */
              <motion.div
                key="processing"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <div className="text-center mb-8">
                  <p className="font-semibold text-zinc-900">Analyzing your batch</p>
                  <p className="text-sm text-zinc-400 mt-1">This takes just a moment</p>
                </div>
                <div className="space-y-4">
                  {status.steps.map((step, i) => (
                    <motion.div
                      key={step.label}
                      className="flex items-center gap-4"
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.15, duration: 0.3 }}
                    >
                      <div
                        className={cn(
                          'w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300',
                          step.done
                            ? 'bg-[#34c759] text-white'
                            : 'bg-zinc-100 text-zinc-300'
                        )}
                      >
                        {step.done ? (
                          <CheckCircle className="w-4 h-4" />
                        ) : (
                          <div className="w-2 h-2 rounded-full bg-current" />
                        )}
                      </div>
                      <span className={cn('text-sm', step.done ? 'text-zinc-900 font-medium' : 'text-zinc-400')}>
                        {step.label}
                      </span>
                      {!step.done && status.state !== 'complete' && i === status.steps.findIndex((s) => !s.done) && (
                        <svg className="animate-spin w-4 h-4 text-[#0071e3] ml-auto" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                        </svg>
                      )}
                    </motion.div>
                  ))}
                </div>
                {status.state === 'complete' && (
                  <motion.p
                    className="text-center text-sm text-[#34c759] font-medium mt-6"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    Done — redirecting to results...
                  </motion.p>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </FrostedCard>

        {/* CSV format guide */}
        {status.state === 'idle' && (
          <div className="mt-6">
            <p className="text-xs font-medium text-zinc-400 uppercase tracking-wide mb-3">Expected CSV format</p>
            <div className="rounded-xl bg-zinc-900 p-4 overflow-x-auto">
              <pre className="text-xs text-zinc-300 font-mono leading-relaxed">
{`claim_id,payer_name,claim_amount,submitted_date,expected_reimbursement_date,claim_status
CLM-10001,CVS Caremark,1250.00,2026-03-01,2026-04-01,submitted
CLM-10002,CVS Caremark,890.50,2026-03-01,2026-04-01,submitted`}
              </pre>
            </div>
          </div>
        )}
      </div>
    </PageTransition>
  );
}
