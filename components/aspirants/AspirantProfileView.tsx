'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowLeft,
  Calendar,
  CheckCircle2,
  HandHeart,
  HeartHandshake,
  Mail,
  ShieldCheck,
  UserCheck,
  Users,
} from 'lucide-react';
import { useAppState } from '@/components/providers/AppStateProvider';
import { ASPIRANTS } from '@/lib/kenya-data';
import { t } from '@/lib/i18n';
import { UI_IMAGES } from '@/lib/ui-assets';

export function AspirantProfileView({ slug }: { slug: string }) {
  const {
    state,
    toggleFollowAspirant,
    togglePledgeAspirant,
    toggleEventRsvp,
    recordContribution,
  } = useAppState();
  const lang = state.lang;

  const aspirant = ASPIRANTS.find((a) => a.slug === slug) || ASPIRANTS[0];

  const [tab, setTab] = useState<'about' | 'plan' | 'events' | 'ledger'>('about');
  const [sharePledgeIdentity, setSharePledgeIdentity] = useState(false);
  const [mpesaAmount, setMpesaAmount] = useState('500');
  const [mpesaStatus, setMpesaStatus] = useState('');

  const isFollowing = state.followedSlugs.includes(aspirant.slug);
  const pledge = state.pledgedSlugs.find((p) => p.slug === aspirant.slug);

  const handleMpesaGive = (e: React.FormEvent) => {
    e.preventDefault();
    const amt = Number(mpesaAmount);
    const res = recordContribution({
      amountKes: amt,
      description: `Supporter M-Pesa Gift to ${aspirant.name}`,
      channel: 'mpesa',
      sourceType: 'kenyan_citizen',
    });
    if (!res.ok) {
      setMpesaStatus(res.error || 'Unable to process pledge.');
    } else {
      setMpesaStatus(`M-Pesa STK prompt logged for KES ${amt.toLocaleString('en-KE')} to ${aspirant.name}'s campaign ledger.`);
    }
  };

  return (
    <div className="space-y-8">
      {/* Candidate Header Banner Matching Mockup "Hon. James Mwangi" */}
      <section className="relative bg-[#0B0B0B] text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-3 flex justify-center md:justify-start">
            <div className="relative w-36 h-36 sm:w-44 sm:h-44 rounded-2xl overflow-hidden border-2 border-white/20 bg-neutral-900">
              <Image
                src={UI_IMAGES[aspirant.imageKey]}
                alt={aspirant.name}
                fill
                sizes="180px"
                referrerPolicy="no-referrer"
                className="object-cover object-top"
              />
            </div>
          </div>

          <div className="md:col-span-9 space-y-3">
            <Link
              href="/aspirants"
              className="inline-flex items-center gap-1.5 text-xs text-neutral-300 hover:text-white"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to National Directory
            </Link>

            <div className="flex flex-wrap items-center gap-3 text-xs">
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#7BCB7E]">
                <CheckCircle2 className="w-4 h-4" />
                Verified Independent
              </span>
              <span aria-hidden="true">·</span>
              <span className="text-neutral-300">Symbol: {aspirant.symbolName}</span>
              <span aria-hidden="true">·</span>
              <span className="text-neutral-300">Non-party since {aspirant.nonPartyDeclaredOn}</span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl font-bold">{aspirant.name}</h1>
            <p className="text-sm sm:text-base text-neutral-200">
              {aspirant.countyName} County · {t(aspirant.seatLabel, lang)}
            </p>
            <p className="text-xs font-semibold text-[#7BCB7E]">{t(aspirant.tagline, lang)}</p>
          </div>
        </div>
        <div className="flag-band flag-band-thin" aria-hidden="true" />
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Connect Card (Matching Mockup "Connect with James") */}
        <aside className="lg:col-span-4 space-y-5">
          <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-5 space-y-3">
            <h2 className="font-display text-lg font-bold">
              Connect with {aspirant.name.split(' ')[1] || aspirant.name}
            </h2>

            <button
              type="button"
              onClick={() => toggleFollowAspirant(aspirant.slug)}
              className={`min-h-[44px] w-full px-4 rounded-xl border text-sm font-semibold flex items-center justify-between cursor-pointer transition-colors ${
                isFollowing
                  ? 'bg-[var(--green-600)] text-[var(--on-green)] border-[var(--green-600)]'
                  : 'border-[var(--color-border)] hover:bg-[var(--color-surface)]'
              }`}
            >
              <span className="flex items-center gap-2">
                <UserCheck className="w-4 h-4" />
                {isFollowing ? 'Following Updates' : 'Follow Updates'}
              </span>
              <span className="font-mono-tabular text-xs">
                {(aspirant.followersCount + (isFollowing ? 1 : 0)).toLocaleString('en-KE')}
              </span>
            </button>

            <div className="p-3.5 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] space-y-2.5">
              <button
                type="button"
                onClick={() => togglePledgeAspirant(aspirant.slug, sharePledgeIdentity)}
                className={`min-h-[44px] w-full px-4 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer ${
                  pledge
                    ? 'bg-[var(--green-50)] text-[var(--green-700)] border border-[var(--green-600)]'
                    : 'bg-[var(--green-600)] text-[var(--on-green)]'
                }`}
              >
                <HeartHandshake className="w-4 h-4" />
                {pledge ? 'Pledged Support' : 'Pledge Civic Support'}
              </button>
              <label className="flex items-start gap-2 text-[11px] text-[var(--color-muted)] cursor-pointer">
                <input
                  type="checkbox"
                  checked={sharePledgeIdentity}
                  onChange={(e) => setSharePledgeIdentity(e.target.checked)}
                  className="mt-0.5 accent-[var(--green-600)]"
                />
                <span>
                  Share my name with this campaign (private by default per data protection rules).
                </span>
              </label>
            </div>

            <Link
              href="/portal?tab=constellations"
              className="min-h-[44px] w-full px-4 rounded-xl border border-[var(--color-border)] hover:bg-[var(--color-surface)] text-sm font-semibold flex items-center gap-2"
            >
              <Users className="w-4 h-4 text-[var(--green-600)]" />
              Join Volunteer Team / Needs Board
            </Link>

            <Link
              href="/i-government"
              className="min-h-[44px] w-full px-4 rounded-xl border border-[var(--color-border)] hover:bg-[var(--color-surface)] text-sm font-semibold flex items-center gap-2"
            >
              <Mail className="w-4 h-4 text-[var(--green-600)]" />
              Ask an On-the-Record Question
            </Link>
          </div>

          {/* M-Pesa Micro-Giving Card */}
          <form
            onSubmit={handleMpesaGive}
            className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-5 space-y-3"
          >
            <div className="flex items-center gap-2">
              <HandHeart className="w-4 h-4 text-[var(--green-600)]" />
              <h3 className="font-display text-base font-bold">Support via M-Pesa</h3>
            </div>
            <p className="text-xs text-[var(--color-muted)]">
              Direct to campaign financing account · Recorded on Transparency Ledger.
            </p>
            <div className="grid grid-cols-3 gap-2">
              {['200', '500', '2000'].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setMpesaAmount(preset)}
                  className={`h-10 rounded-lg border text-xs font-mono-tabular font-semibold cursor-pointer ${
                    mpesaAmount === preset
                      ? 'bg-[var(--green-600)] text-[var(--on-green)] border-[var(--green-600)]'
                      : 'border-[var(--color-border)]'
                  }`}
                >
                  KES {preset}
                </button>
              ))}
            </div>
            <input
              type="number"
              min={50}
              value={mpesaAmount}
              onChange={(e) => setMpesaAmount(e.target.value)}
              aria-label="Contribution amount in KES"
              className="w-full h-11 px-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-paper)] text-sm font-mono-tabular"
            />
            {mpesaStatus && (
              <p className="text-xs font-semibold text-[var(--green-600)]">{mpesaStatus}</p>
            )}
            <button
              type="submit"
              className="w-full min-h-[44px] rounded-xl bg-[var(--green-600)] hover:bg-[var(--green-700)] text-[var(--on-green)] text-sm font-semibold cursor-pointer"
            >
              Send M-Pesa STK Prompt
            </button>
          </form>
        </aside>

        {/* Right: Tabs & Content */}
        <div className="lg:col-span-8 space-y-6">
          <div className="flex flex-wrap items-center gap-2 border-b border-[var(--color-border)] pb-1">
            {[
              { id: 'about', label: 'About & Agenda' },
              { id: 'plan', label: 'My Plan & Mandate Guard' },
              { id: 'events', label: 'Campaign Activities' },
              { id: 'ledger', label: 'Transparency Ledger' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id as typeof tab)}
                className={`min-h-[42px] px-3 sm:px-4 text-xs sm:text-sm font-semibold border-b-2 transition-colors cursor-pointer ${
                  tab === item.id
                    ? 'border-[var(--green-600)] text-[var(--color-ink)]'
                    : 'border-transparent text-[var(--color-muted)] hover:text-[var(--color-ink)]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {tab === 'about' && (
            <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-6 space-y-4">
              <h2 className="font-display text-xl font-bold">About {aspirant.name}</h2>
              <p className="text-sm sm:text-base text-[var(--color-muted)] leading-relaxed">
                {t(aspirant.bio, lang)}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3 border-t border-[var(--color-border)]">
                <div>
                  <p className="text-xs text-[var(--color-muted)]">Charter Status</p>
                  <p className="font-semibold text-sm text-[var(--green-600)] flex items-center gap-1 mt-0.5">
                    <ShieldCheck className="w-4 h-4" />
                    Signed v1.0
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[var(--color-muted)]">Raised (Verified)</p>
                  <p className="font-mono-tabular font-bold text-base mt-0.5">
                    KES {aspirant.totalRaisedKes.toLocaleString('en-KE')}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[var(--color-muted)]">Spent (Audited)</p>
                  <p className="font-mono-tabular font-bold text-base mt-0.5">
                    KES {aspirant.totalSpentKes.toLocaleString('en-KE')}
                  </p>
                </div>
              </div>
            </div>
          )}

          {tab === 'plan' && (
            <div className="space-y-4">
              {aspirant.manifesto.map((item) => (
                <article
                  key={item.id}
                  className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-5 space-y-2.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-mono-tabular font-semibold text-[var(--color-muted)]">
                      {item.constitutionalRef}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 font-semibold ${
                        item.inMandate ? 'text-[var(--green-600)]' : 'text-[var(--red-600)]'
                      }`}
                    >
                      {item.inMandate ? (
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      ) : (
                        <AlertTriangle className="w-3.5 h-3.5" />
                      )}
                      {item.inMandate ? 'Within Office Mandate' : 'Mandate Guard: Intergovernmental Flag'}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-bold">{t(item.title, lang)}</h3>
                  <p className="text-sm text-[var(--color-muted)]">{t(item.description, lang)}</p>
                  <div className="pt-2 border-t border-[var(--color-border)] flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span>Budget Line: {item.budgetLine}</span>
                    <span className="font-mono-tabular font-bold">
                      Est. KES {item.estimatedCostKes.toLocaleString('en-KE')}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          )}

          {tab === 'events' && (
            <div className="space-y-3">
              {(aspirant.events.length > 0 ? aspirant.events : state.events.slice(0, 2)).map((ev) => {
                const rsvped = state.rsvpEventIds.includes(ev.id);
                return (
                  <div
                    key={ev.id}
                    className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-5 flex flex-wrap items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-xs text-[var(--green-600)] font-semibold">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{ev.startsAt.slice(0, 10)} · EAT</span>
                      </div>
                      <h3 className="font-display text-base font-bold">{t(ev.title, lang)}</h3>
                      <p className="text-xs text-[var(--color-muted)]">
                        {ev.venue} · {ev.rsvpCount} attending
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleEventRsvp(ev.id)}
                      className={`min-h-[44px] px-5 rounded-xl text-xs font-semibold cursor-pointer ${
                        rsvped
                          ? 'bg-[var(--green-50)] text-[var(--green-700)] border border-[var(--green-600)]'
                          : 'bg-[var(--green-600)] text-[var(--on-green)]'
                      }`}
                    >
                      {rsvped ? 'RSVP Confirmed' : 'Join Event'}
                    </button>
                  </div>
                );
              })}
            </div>
          )}

          {tab === 'ledger' && (
            <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-6 space-y-4">
              <h2 className="font-display text-xl font-bold">Public Transparency Ledger</h2>
              <p className="text-xs text-[var(--color-muted)]">
                Append-only double-entry financial summary compliant with IEBC campaign reporting rules.
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead>
                    <tr className="border-b border-[var(--color-border)] text-left text-[var(--color-muted)]">
                      <th className="py-2">Date</th>
                      <th className="py-2">Description</th>
                      <th className="py-2">Account</th>
                      <th className="py-2 text-right">Debit (KES)</th>
                      <th className="py-2 text-right">Credit (KES)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--color-border)]">
                    {state.ledger.slice(0, 8).map((row) => (
                      <tr key={row.id}>
                        <td className="py-2 font-mono-tabular">{row.postedAt}</td>
                        <td className="py-2">{row.description}</td>
                        <td className="py-2 font-mono-tabular">{row.account}</td>
                        <td className="py-2 text-right font-mono-tabular">
                          {row.debitKes ? row.debitKes.toLocaleString('en-KE') : '—'}
                        </td>
                        <td className="py-2 text-right font-mono-tabular">
                          {row.creditKes ? row.creditKes.toLocaleString('en-KE') : '—'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
