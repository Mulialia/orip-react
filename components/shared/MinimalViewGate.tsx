'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Building2, FileCheck2, Lock, ShieldCheck } from 'lucide-react';
import { useAppState } from '@/components/providers/AppStateProvider';

export function MinimalViewGate({
  moduleName,
  children,
}: {
  moduleName: string;
  children: React.ReactNode;
}) {
  const { state, hydrated } = useAppState();

  if (!hydrated) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16 text-center text-sm text-[var(--color-muted)]">
        Loading {moduleName}…
      </div>
    );
  }

  if (!state.minimalView) {
    return <>{children}</>;
  }

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
      <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] overflow-hidden text-center">
        <div className="flag-band" aria-hidden="true" />
        <div className="p-8 sm:p-10 space-y-5">
          <div className="w-14 h-14 rounded-2xl bg-[var(--red-50)] text-[var(--red-600)] mx-auto flex items-center justify-center">
            <Lock className="w-7 h-7" />
          </div>

          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wide text-[var(--red-600)]">
              Minimal View Mode Active
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[var(--color-ink)]">
              {moduleName} is Currently Locked
            </h1>
            <p className="text-sm sm:text-base text-[var(--color-muted)] max-w-lg mx-auto leading-relaxed">
              This section is temporarily unavailable while Minimal View mode is enabled. You can still read and sign The Independents Charter 2027 and explore ORIP.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              href="/"
              className="min-h-[44px] px-5 rounded-xl bg-[var(--green-600)] hover:bg-[var(--green-700)] text-[var(--on-green)] text-sm font-semibold inline-flex items-center gap-2 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Return Home</span>
            </Link>
            <Link
              href="/charter"
              className="min-h-[44px] px-5 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-ink)] hover:border-[var(--green-600)] text-sm font-semibold inline-flex items-center gap-2 transition-colors"
            >
              <FileCheck2 className="w-4 h-4 text-[var(--green-600)]" />
              <span>Charter 2027</span>
            </Link>
            <Link
              href="/orip"
              className="min-h-[44px] px-5 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-ink)] hover:border-[var(--green-600)] text-sm font-semibold inline-flex items-center gap-2 transition-colors"
            >
              <Building2 className="w-4 h-4 text-[var(--green-600)]" />
              <span>ORIP</span>
            </Link>
          </div>

          <div className="pt-4 border-t border-[var(--color-border)]">
            <Link
              href="/admin"
              className="text-xs font-medium text-[var(--color-muted)] hover:text-[var(--color-ink)] inline-flex items-center gap-1.5"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Administrator? Manage Minimal View in Admin Controls</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
