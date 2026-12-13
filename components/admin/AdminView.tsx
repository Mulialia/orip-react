'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  CheckCircle2,
  Eye,
  EyeOff,
  Lock,
  LogOut,
  ShieldCheck,
  Unlock,
} from 'lucide-react';
import { useAppState } from '@/components/providers/AppStateProvider';

export function AdminView() {
  const { state, loginAdmin, logoutAdmin, setMinimalView } = useAppState();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [feedback, setFeedback] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setFeedback('');
    const res = loginAdmin(email, password);
    if (!res.ok) {
      setError(res.error || 'Unable to sign in.');
      return;
    }
    setPassword('');
    setFeedback('Signed in as temporary frontend administrator.');
  };

  const handleToggleMinimalView = () => {
    setError('');
    setFeedback('');
    const next = !state.minimalView;
    const res = setMinimalView(next);
    if (!res.ok) {
      setError(res.error || 'Unable to change Minimal View mode.');
      return;
    }
    setFeedback(
      next
        ? 'Minimal View mode is now ON. i-Government, Aspirants, and Portal links and pages are locked.'
        : 'Minimal View mode is now OFF. All platform modules are unlocked.'
    );
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 space-y-6">
      <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] overflow-hidden">
        <div className="bg-[#0B0B0B] text-white px-6 py-6 flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-[#7BCB7E] flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4" />
              PLATFORM ADMINISTRATION (TEMP)
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-bold">
              Admin Controls & Minimal View
            </h1>
            <p className="text-xs sm:text-sm text-neutral-300">
              Switch Minimal View mode on or off to lock or unlock i-Government, Aspirants, Portal, Join / Login, and Charter signing.
            </p>
          </div>
          {state.adminAuthenticated && (
            <button
              type="button"
              onClick={() => {
                logoutAdmin();
                setFeedback('Signed out of Admin Controls.');
              }}
              className="min-h-[42px] px-4 rounded-xl border border-white/30 bg-white/10 hover:bg-white/20 text-white text-xs font-semibold inline-flex items-center gap-2 cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>Log Out</span>
            </button>
          )}
        </div>
        <div className="flag-band flag-band-thin" aria-hidden="true" />

        <div className="p-6 sm:p-8 space-y-6">
          {!state.adminAuthenticated ? (
            <>
              <form onSubmit={handleLogin} className="space-y-4">
                <div className="space-y-1.5">
                  <label htmlFor="admin-email" className="text-xs font-semibold text-[var(--color-ink)]">
                    Admin Email
                  </label>
                  <input
                    id="admin-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter admin email"
                    className="w-full h-11 px-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-paper)] text-sm text-[var(--color-ink)]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="admin-password" className="text-xs font-semibold text-[var(--color-ink)]">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      id="admin-password"
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter temporary admin password"
                      className="w-full h-11 pl-3 pr-11 rounded-xl border border-[var(--color-border)] bg-[var(--color-paper)] text-sm text-[var(--color-ink)]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="absolute right-0 top-0 h-11 w-11 flex items-center justify-center text-[var(--color-muted)] hover:text-[var(--color-ink)] cursor-pointer"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {error && (
                  <p role="alert" className="text-xs font-semibold text-[var(--red-600)]">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full min-h-[46px] rounded-xl bg-[var(--green-600)] hover:bg-[var(--green-700)] text-[var(--on-green)] text-sm font-semibold cursor-pointer transition-colors"
                >
                  Sign In to Admin Controls
                </button>
              </form>
            </>
          ) : (
            <div className="space-y-6">
              {feedback && (
                <div className="rounded-xl border border-[var(--green-600)]/40 bg-[var(--green-50)] px-4 py-3 text-xs sm:text-sm font-medium text-[var(--green-700)] flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{feedback}</span>
                </div>
              )}

              {error && (
                <p role="alert" className="text-xs font-semibold text-[var(--red-600)]">
                  {error}
                </p>
              )}

              {/* Minimal View Toggle Card */}
              <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    {state.minimalView ? (
                      <Lock className="w-5 h-5 text-[var(--red-600)]" />
                    ) : (
                      <Unlock className="w-5 h-5 text-[var(--green-600)]" />
                    )}
                    <h2 className="font-display text-lg font-bold text-[var(--color-ink)]">
                      Minimal View Mode: {state.minimalView ? 'ON' : 'OFF'}
                    </h2>
                  </div>
                  <p className="text-xs sm:text-sm text-[var(--color-muted)] max-w-md">
                    {state.minimalView
                      ? 'i-Government, Aspirants, and Portal links and routes are currently locked out.'
                      : 'All platform modules, including i-Government, Aspirants, and Portal, are currently visible and accessible.'}
                  </p>
                </div>

                <button
                  type="button"
                  role="switch"
                  aria-checked={state.minimalView}
                  aria-label="Toggle Minimal View mode"
                  onClick={handleToggleMinimalView}
                  className={`min-h-[46px] px-6 rounded-xl text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                    state.minimalView
                      ? 'bg-[var(--green-600)] hover:bg-[var(--green-700)] text-[var(--on-green)]'
                      : 'bg-[var(--red-600)] hover:bg-[var(--red-700)] text-[var(--on-red)]'
                  }`}
                >
                  {state.minimalView ? 'Turn OFF (Unlock All)' : 'Turn ON (Lock Modules)'}
                </button>
              </div>

              {/* Module Status Summary */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="rounded-xl border border-[var(--color-border)] p-4 space-y-2">
                  <p className="font-semibold text-[var(--color-ink)]">Controlled by Minimal View</p>
                  <ul className="space-y-1.5 text-[var(--color-muted)]">
                    {[
                      { label: 'i-Government', href: '/i-government' },
                      { label: 'Aspirants Directory & Profiles', href: '/aspirants' },
                      { label: 'Member & Candidate Portal', href: '/portal' },
                      { label: 'Join / Login', href: '/join' },
                      { label: 'Charter Signature Page', href: '/charter' },
                    ].map((mod) => (
                      <li key={mod.href} className="flex items-center justify-between">
                        <span>{mod.label}</span>
                        <span
                          className={`font-semibold ${
                            state.minimalView ? 'text-[var(--red-600)]' : 'text-[var(--green-600)]'
                          }`}
                        >
                          {state.minimalView ? 'Locked' : 'Open'}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-[var(--color-border)] p-4 space-y-2">
                  <p className="font-semibold text-[var(--color-ink)]">Always Available</p>
                  <ul className="space-y-1.5 text-[var(--color-muted)]">
                    {[
                      { label: 'Home', href: '/' },
                      { label: 'The Independents Charter 2027', href: '/charter' },
                      { label: 'ORIP Register & Rules', href: '/orip' },
                    ].map((mod) => (
                      <li key={mod.href} className="flex items-center justify-between">
                        <Link href={mod.href} className="hover:underline text-[var(--color-ink)]">
                          {mod.label}
                        </Link>
                        <span className="font-semibold text-[var(--green-600)]">Open</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Recent Audit Log */}
              <div className="space-y-2">
                <h3 className="font-display text-sm font-bold text-[var(--color-ink)]">
                  Recent Admin & Audit Activity
                </h3>
                <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] divide-y divide-[var(--color-border)] max-h-48 overflow-y-auto">
                  {state.auditLog.slice(0, 6).map((entry) => (
                    <div
                      key={entry.id}
                      className="px-4 py-2.5 flex items-center justify-between gap-4 text-xs"
                    >
                      <span className="text-[var(--color-ink)]">
                        <strong>{entry.actor}</strong> — {entry.action}
                      </span>
                      <span className="font-mono-tabular text-[var(--color-muted)] shrink-0">
                        {entry.timestamp}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
