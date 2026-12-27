'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { AlertTriangle, RotateCcw } from 'lucide-react';

export default function Error({
  error,
  unstable_retry,
}: {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}) {
  useEffect(() => {
    console.error('[LaunchStack ErrorBoundary]', error);
  }, [error]);

  return (
    <div className="min-h-screen bg-[#09090B] text-[#F5F2EB] flex items-center justify-center px-6 py-20">
      <div className="max-w-md w-full rounded-2xl border border-[#C9A24D]/25 bg-[#111114] p-8 text-center">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-rose-500/30 bg-rose-500/10 text-rose-400">
          <AlertTriangle className="h-6 w-6" />
        </div>
        <h2 className="text-2xl font-semibold text-[#F5F2EB]">Something went wrong</h2>
        <p className="mt-2 text-sm text-[#9C968B]">
          An unexpected rendering error occurred. You can retry loading this section or return to the homepage.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => unstable_retry()}
            className="btn-gold rounded-xl px-5 py-2.5 text-xs sm:text-sm inline-flex items-center gap-2"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Try Again</span>
          </button>
          <Link href="/" className="btn-outline-gold rounded-xl px-5 py-2.5 text-xs sm:text-sm">
            Go Home
          </Link>
        </div>
      </div>
    </div>
  );
}
