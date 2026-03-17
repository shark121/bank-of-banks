'use client';
import { useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';

type UploadState = 'idle' | 'file_selected' | 'parsing' | 'validating' | 'complete' | 'error';

interface UploadStatus {
  state: UploadState;
  fileName: string | null;
  fileSize: string | null;
  rowCount: number | null;
  error: string | null;
  steps: { label: string; done: boolean }[];
}

export function useBatchUpload() {
  const router = useRouter();
  const [status, setStatus] = useState<UploadStatus>({
    state: 'idle',
    fileName: null,
    fileSize: null,
    rowCount: null,
    error: null,
    steps: [
      { label: 'Reading file', done: false },
      { label: 'Validating claim format', done: false },
      { label: 'Checking payer eligibility', done: false },
    ],
  });

  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  const selectFile = useCallback((file: File) => {
    if (!file.name.endsWith('.csv')) {
      setStatus((s) => ({ ...s, state: 'error', error: 'Please upload a CSV file.' }));
      return;
    }
    setStatus((s) => ({
      ...s,
      state: 'file_selected',
      fileName: file.name,
      fileSize: formatFileSize(file.size),
      error: null,
    }));
  }, []);

  const analyze = useCallback(() => {
    setStatus((s) => ({ ...s, state: 'parsing' }));

    setTimeout(() => {
      setStatus((s) => ({
        ...s,
        rowCount: 89,
        steps: [{ label: 'Reading file', done: true }, ...s.steps.slice(1)],
        state: 'validating',
      }));

      setTimeout(() => {
        setStatus((s) => ({
          ...s,
          steps: [s.steps[0], { label: 'Validating claim format', done: true }, s.steps[2]],
        }));

        setTimeout(() => {
          setStatus((s) => ({
            ...s,
            steps: s.steps.map((step) => ({ ...step, done: true })),
            state: 'complete',
          }));
          setTimeout(() => {
            router.push('/batches/batch-002');
          }, 800);
        }, 1000);
      }, 800);
    }, 500);
  }, [router]);

  const reset = useCallback(() => {
    setStatus({
      state: 'idle',
      fileName: null,
      fileSize: null,
      rowCount: null,
      error: null,
      steps: [
        { label: 'Reading file', done: false },
        { label: 'Validating claim format', done: false },
        { label: 'Checking payer eligibility', done: false },
      ],
    });
  }, []);

  return { status, selectFile, analyze, reset };
}
