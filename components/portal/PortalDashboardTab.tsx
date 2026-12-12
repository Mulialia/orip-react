'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  Eye,
  Heart,
  MessageCircleQuestion,
  ShieldAlert,
  Sparkles,
  Users,
  Vote,
} from 'lucide-react';
import {
  INITIAL_BUDGET_OPTIONS,
  useAppState,
} from '@/components/providers/AppStateProvider';
import { UI_IMAGES } from '@/lib/ui-assets';
import { t } from '@/lib/i18n';

export function PortalDashboardTab({
  onSwitchTab,
}: {
  onSwitchTab: (tab: 'dashboard' | 'qualify' | 'campaign' | 'constellations') => void;
}) {
  const {
    state,
    verifyProject,
    voteBudgetOption,
    awardHakiPoints,
    updateProfile,
  } = useAppState();
  const lang = state.lang;

  const [katibaQuestion, setKatibaQuestion] = useState('');
  const [katibaReply, setKatibaReply] = useState<{
    answer: string;
    citations: string[];
    mode: string;
  } | null>(null);
  const [katibaLoading, setKatibaLoading] = useState(false);
  const [firewallNotice, setFirewallNotice] = useState('');

  const handleAskKatiba = async (e: React.FormEvent) => {
    e.preventDefault();
    if (katibaQuestion.trim().length < 3) return;
    setKatibaLoading(true);
    try {
      const res = await fetch('/api/katiba', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: katibaQuestion, lang }),
      });
      const data = await res.json();
      setKatibaReply(data);
    } catch {
      setKatibaReply({
        answer: 'Unable to reach Ask the Katiba right now. Please try again.',
        citations: ['Offline Fallback'],
        mode: 'fallback',
      });
    } finally {
      setKatibaLoading(false);
    }
  };

  const testBlockedReward = () => {
    const res = awardHakiPoints('pledge_candidate', 'Attempted reward for candidate pledge', 50, 'test-block');
    if (!res.ok && res.error) {
      setFirewallNotice(res.error);
    }
  };

  return (
    <div className="space-y-6">
      {/* Welcome Banner Matching Mockup "Welcome back, Mary!" */}
      <div className="relative rounded-2xl overflow-hidden bg-[#0B0B0B] text-white border border-[var(--color-border)]">
        {!state.dataSaver && (
          <div className="absolute inset-0">
            <Image
              src={UI_IMAGES.skyline}
              alt="Nairobi Kenya skyline"
              fill
              priority
              sizes="100vw"
              referrerPolicy="no-referrer"
              className="object-cover opacity-40"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/65 to-black/40" />
          </div>
        )}
        <div className="relative p-6 sm:p-8 flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold text-[#7BCB7E]">
              {state.profile.identityLevel} · {state.profile.category.toUpperCase()} · NAIROBI WEST WARD
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold">
              Welcome back, {state.profile.displayName.split(' ')[0]}!
            </h2>
            <p className="text-sm text-neutral-200">
              Together, we can build a better Kenya.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onSwitchTab('campaign')}
            className="min-h-[44px] px-5 rounded-xl bg-[#006600] hover:bg-[#004D00] text-white text-xs sm:text-sm font-semibold cursor-pointer"
          >
            Open Campaign Workspace
          </button>
        </div>
      </div>

      {/* 4 KPI Summary Cards Matching Mockup */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-4 text-center space-y-1">
          <Users className="w-6 h-6 text-[var(--green-600)] mx-auto" />
          <p className="font-display text-2xl font-bold tabular-nums">3</p>
          <p className="text-xs text-[var(--color-muted)]">Active Teams</p>
        </div>
        <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-4 text-center space-y-1">
          <Calendar className="w-6 h-6 text-[var(--green-600)] mx-auto" />
          <p className="font-display text-2xl font-bold tabular-nums">{state.rsvpEventIds.length + 4}</p>
          <p className="text-xs text-[var(--color-muted)]">Events</p>
        </div>
        <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-4 text-center space-y-1">
          <Heart className="w-6 h-6 text-[var(--red-600)] mx-auto" />
          <p className="font-display text-2xl font-bold tabular-nums">
            {state.ledger.filter((l) => l.debitKes > 0).length + 10}
          </p>
          <p className="text-xs text-[var(--color-muted)]">Contributions</p>
        </div>
        <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-4 text-center space-y-1">
          <Award className="w-6 h-6 text-[var(--green-600)] mx-auto" />
          <p className="font-display text-2xl font-bold tabular-nums">{state.profile.hakiPoints}</p>
          <p className="text-xs text-[var(--color-muted)]">Haki Points (Mlinzi)</p>
        </div>
      </div>

      {/* Active Teams + Ask the Katiba */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Active Teams & Project Watch + Bajeti Yangu */}
        <div className="lg:col-span-7 space-y-6">
          {/* Active Team Card Matching Mockup */}
          <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-base font-bold">Your Active Teams</h3>
              <button
                type="button"
                onClick={() => onSwitchTab('campaign')}
                className="text-xs font-semibold text-[var(--green-600)] hover:underline cursor-pointer"
              >
                View All
              </button>
            </div>
            <div className="p-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="font-display text-sm font-bold">Hon. James Mwangi’s Campaign</p>
                <p className="text-xs text-[var(--color-muted)]">
                  Nairobi County · Role: Finance & Ward Lead · +24 team members
                </p>
              </div>
              <Link
                href="/aspirants/james-mwangi"
                className="min-h-[40px] px-4 rounded-lg bg-[var(--green-600)] text-[var(--on-green)] text-xs font-semibold inline-flex items-center"
              >
                Open
              </Link>
            </div>
          </div>

          {/* H3 Project Watch (Kazi Imefanyika?) */}
          <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-display text-base font-bold">Project Watch (Kazi Imefanyika?)</h3>
                <p className="text-xs text-[var(--color-muted)]">
                  Verify public county projects in your ward to earn +30 Haki Points.
                </p>
              </div>
              <Eye className="w-5 h-5 text-[var(--green-600)]" />
            </div>

            <div className="divide-y divide-[var(--color-border)]">
              {state.projects.map((proj) => (
                <div key={proj.id} className="py-3 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-bold">{proj.title}</p>
                    <p className="text-xs text-[var(--color-muted)]">
                      {proj.wardName} · Budget KES {proj.budgetKes.toLocaleString('en-KE')} ·{' '}
                      <span className={proj.reportedStatus === 'stalled' ? 'text-[var(--red-600)] font-semibold' : 'text-[var(--green-600)] font-semibold'}>
                        {proj.reportedStatus.toUpperCase()}
                      </span>{' '}
                      · {proj.verificationsCount} verifications
                    </p>
                  </div>
                  <button
                    type="button"
                    disabled={proj.verifiedByUser}
                    onClick={() => verifyProject(proj.id)}
                    className={`min-h-[40px] px-3.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 ${
                      proj.verifiedByUser
                        ? 'bg-[var(--green-50)] text-[var(--green-700)] border border-[var(--green-600)]'
                        : 'bg-[var(--green-600)] text-[var(--on-green)] cursor-pointer'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {proj.verifiedByUser ? 'Verified (+30 pts)' : 'Verify On-Site'}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* H4 Bajeti Yangu Participatory Budgeting */}
          <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-display text-base font-bold">Bajeti Yangu — Ward Priority Vote</h3>
                <p className="text-xs text-[var(--color-muted)]">
                  One vote per Verified Citizen in Nairobi West Ward.
                </p>
              </div>
              <Vote className="w-5 h-5 text-[var(--green-600)]" />
            </div>
            <div className="space-y-2.5">
              {INITIAL_BUDGET_OPTIONS.map((opt) => {
                const picked = state.budgetVotes?.optionId === opt.id;
                const displayVotes = opt.votes + (picked ? 1 : 0);
                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={Boolean(state.budgetVotes)}
                    onClick={() => voteBudgetOption(opt.id)}
                    className={`w-full p-3.5 rounded-xl border text-left flex items-center justify-between gap-3 transition-colors ${
                      picked
                        ? 'border-[var(--green-600)] bg-[var(--green-50)]'
                        : 'border-[var(--color-border)] hover:bg-[var(--color-surface)]'
                    } ${state.budgetVotes ? 'cursor-default' : 'cursor-pointer'}`}
                  >
                    <div>
                      <p className="text-sm font-semibold">{t(opt.title, lang)}</p>
                      <p className="text-xs font-mono-tabular text-[var(--color-muted)]">
                        Est. KES {opt.costKes.toLocaleString('en-KE')}
                      </p>
                    </div>
                    <span className="font-mono-tabular text-xs font-bold text-[var(--green-600)] shrink-0">
                      {displayVotes} votes
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Ask the Katiba (H9) + Haki Points Incentive Firewall + Consents */}
        <div className="lg:col-span-5 space-y-6">
          {/* Ask the Katiba */}
          <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-[var(--green-600)]" />
                <h3 className="font-display text-base font-bold">Ask the Katiba</h3>
              </div>
              <span className="text-[11px] font-semibold text-[var(--color-muted)]">EN · SW</span>
            </div>
            <p className="text-xs text-[var(--color-muted)]">
              Ask constitutional or IEBC eligibility questions grounded in verified Kenyan law citations.
            </p>

            <form onSubmit={handleAskKatiba} className="space-y-2.5">
              <input
                type="text"
                value={katibaQuestion}
                onChange={(e) => setKatibaQuestion(e.target.value)}
                placeholder="e.g. What does Article 85 require for independents?"
                aria-label="Ask the Katiba question"
                className="w-full h-11 px-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-paper)] text-sm"
              />
              <div className="flex flex-wrap gap-1.5">
                {[
                  'Article 85 party cooling-off',
                  'MP signature threshold',
                  'Fourth Schedule county powers',
                ].map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => setKatibaQuestion(prompt)}
                    className="px-2.5 py-1 rounded-lg border border-[var(--color-border)] text-[11px] hover:bg-[var(--color-surface)] cursor-pointer"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
              <button
                type="submit"
                disabled={katibaLoading}
                className="w-full min-h-[42px] rounded-xl bg-[var(--green-600)] text-[var(--on-green)] text-xs font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <MessageCircleQuestion className="w-4 h-4" />
                <span>{katibaLoading ? 'Searching Katiba…' : 'Ask with Legal Citations'}</span>
              </button>
            </form>

            {katibaReply && (
              <div className="p-3.5 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] text-xs space-y-2">
                <p className="text-[var(--color-ink)] leading-relaxed">{katibaReply.answer}</p>
                <p className="text-[11px] font-semibold text-[var(--green-600)]">
                  Sources: {katibaReply.citations?.join(' · ')}
                </p>
              </div>
            )}
          </div>

          {/* H7 Haki Points & Incentive Firewall */}
          <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-base font-bold">Haki Points & Firewall</h3>
              <Sparkles className="w-4 h-4 text-[var(--green-600)]" />
            </div>
            <p className="text-xs text-[var(--color-muted)]">
              Points reward non-partisan civic actions only. Candidate pledges/votes can never earn rewards.
            </p>
            <div className="divide-y divide-[var(--color-border)] max-h-40 overflow-y-auto">
              {state.hakiLedger.map((hk) => (
                <div key={hk.id} className="py-2 flex items-center justify-between text-xs">
                  <span className="truncate pr-2">{hk.label}</span>
                  <span className="font-mono-tabular font-bold text-[var(--green-600)] shrink-0">
                    +{hk.points}
                  </span>
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={testBlockedReward}
              className="w-full min-h-[40px] px-3 rounded-xl border border-[var(--red-600)]/50 text-[var(--red-600)] text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <ShieldAlert className="w-3.5 h-3.5" />
              Test Incentive Firewall (Block Candidate Reward)
            </button>
            {firewallNotice && (
              <p className="text-[11px] font-semibold text-[var(--red-600)] bg-[var(--red-50)] p-2.5 rounded-lg">
                {firewallNotice}
              </p>
            )}
          </div>

          {/* Quick Privacy Consent Controls */}
          <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-5 space-y-2.5">
            <h3 className="font-display text-sm font-bold">My Privacy Consents</h3>
            <label className="flex items-center justify-between text-xs cursor-pointer">
              <span>Public Directory Listing</span>
              <input
                type="checkbox"
                checked={state.profile.consents.publicListing}
                onChange={(e) =>
                  updateProfile({
                    consents: { ...state.profile.consents, publicListing: e.target.checked },
                  })
                }
                className="w-4 h-4 accent-[var(--green-600)]"
              />
            </label>
            <label className="flex items-center justify-between text-xs cursor-pointer">
              <span>Campaign SMS / WhatsApp Reminders</span>
              <input
                type="checkbox"
                checked={state.profile.consents.communications}
                onChange={(e) =>
                  updateProfile({
                    consents: { ...state.profile.consents, communications: e.target.checked },
                  })
                }
                className="w-4 h-4 accent-[var(--green-600)]"
              />
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}
