'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  ClipboardList,
  Download,
  Eraser,
  FileCheck2,
  Lock,
  Maximize2,
  Minimize2,
  QrCode,
  Scale,
  Search,
  ShieldCheck,
} from 'lucide-react';
import { useAppState } from '@/components/providers/AppStateProvider';
import {
  CHARTER_ARTICLES,
  CHARTER_BODY_HASH,
  CHARTER_PUBLISHED_AT,
  COUNTIES,
} from '@/lib/kenya-data';
import {
  CHARTER_CONVENOR,
  CHARTER_PDF_URL,
  CHARTER_PREAMBLE,
  CHARTER_SCHEDULE_A,
  CHARTER_SCHEDULE_B,
  CHARTER_SCHEDULE_C_STATUS_GUIDE,
  CHARTER_SUBTITLE,
  CHARTER_TAGLINE,
  CHARTER_TITLE,
  CHARTER_WHY_CHOOSE,
} from '@/lib/charter-2027';
import { t } from '@/lib/i18n';
import type { CharterSignatory, SeatLevel } from '@/lib/types';

type CharterTab = 'articles' | 'schedule_a' | 'schedule_b' | 'schedule_c';

export function CharterView() {
  const { state, signCharter, withdrawCharterSignature } = useAppState();
  const lang = state.lang;

  const [activeTab, setActiveTab] = useState<CharterTab>('articles');
  const [ceremonyMode, setCeremonyMode] = useState(false);

  // Signature Page fields (PDF p. 14)
  const [name, setName] = useState(state.profile.fullName || '');
  const [orgName, setOrgName] = useState('');
  const [capacity, setCapacity] = useState<CharterSignatory['capacity']>('aspirant');
  const [seat, setSeat] = useState<SeatLevel>('mca');
  const [countyName, setCountyName] = useState('Nairobi');
  const [constituencyOrWard, setConstituencyOrWard] = useState('');
  const [symbolName, setSymbolName] = useState('');
  const [contact, setContact] = useState(state.profile.phone || '');
  const [witnessName, setWitnessName] = useState('');
  const [isPublic, setIsPublic] = useState(true);
  const [confirmedRead, setConfirmedRead] = useState(false);
  const [hasDrawn, setHasDrawn] = useState(false);
  const [formError, setFormError] = useState('');
  const [activeCertificate, setActiveCertificate] = useState<CharterSignatory | null>(null);
  const [verifyQuery, setVerifyQuery] = useState('');

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawingRef = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.lineWidth = 2.2;
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#006600';
  }, [ceremonyMode]);

  const startDraw = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    drawingRef.current = true;
    ctx.beginPath();
    ctx.moveTo(e.clientX - rect.left, e.clientY - rect.top);
    setHasDrawn(true);
  };

  const moveDraw = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.lineTo(e.clientX - rect.left, e.clientY - rect.top);
    ctx.stroke();
  };

  const endDraw = () => {
    drawingRef.current = false;
  };

  const clearSignaturePad = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setHasDrawn(false);
  };

  const handleSignSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    if (state.minimalView) {
      setFormError('Charter signing is currently deactivated while Minimal View mode is enabled.');
      return;
    }
    if (!confirmedRead) {
      setFormError(
        'Please confirm you have read and understood The Independents Charter 2027 (Articles 1–10 and Schedules A–C).'
      );
      return;
    }
    const res = signCharter({
      name,
      orgName: capacity === 'organisation' ? orgName : undefined,
      capacity,
      countyName,
      seat: capacity === 'aspirant' || capacity === 'leader' ? seat : undefined,
      constituencyOrWard,
      symbolName,
      contact,
      witnessName,
      isPublic,
    });
    if (!res.ok || !res.signatory) {
      setFormError(res.error || 'Unable to sign Charter.');
      return;
    }
    setActiveCertificate(res.signatory);
  };

  const activeSignatories = state.signatories.filter((s) => !s.withdrawnAt);
  const publicSignatories = activeSignatories.filter((s) => s.isPublic);
  const verifiedMatch = verifyQuery.trim()
    ? state.signatories.find((s) =>
        s.signatureHash.toLowerCase().includes(verifyQuery.trim().toLowerCase())
      )
    : null;

  const tabs: Array<{
    id: CharterTab;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }> = [
    { id: 'articles', label: 'Preamble & Articles 1–10', icon: BookOpen },
    { id: 'schedule_a', label: 'Schedule A: Voters’ Pledge', icon: Award },
    { id: 'schedule_b', label: 'Schedule B: Rights Agenda', icon: Scale },
    { id: 'schedule_c', label: 'Schedule C: Promise Register', icon: ClipboardList },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Header Banner Aligned to Official 2027 PDF */}
      <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] overflow-hidden">
        <div className="flag-band" aria-hidden="true" />
        <div className="p-6 sm:p-8 space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-2 max-w-3xl">
              <p className="text-xs font-semibold text-[var(--green-600)]">
                {CHARTER_CONVENOR.toUpperCase()} · {CHARTER_TAGLINE.toUpperCase()}
              </p>
              <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--color-ink)]">
                {lang === 'en' ? CHARTER_TITLE : 'Mkataba wa Wahuru 2027'}
              </h1>
              <p className="text-sm sm:text-base text-[var(--color-muted)] leading-relaxed">
                {lang === 'en'
                  ? CHARTER_SUBTITLE
                  : 'Agano kati ya wagombea huru na wananchi wa Kenya kwa Uchaguzi Mkuu wa Agosti 10, 2027 na muhula unaofuata.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={CHARTER_PDF_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-paper)] text-[var(--color-ink)] hover:border-[var(--green-600)] text-xs sm:text-sm font-semibold inline-flex items-center gap-2"
              >
                <Download className="w-4 h-4 text-[var(--green-600)]" />
                <span>Official PDF</span>
              </a>
              <button
                type="button"
                onClick={() => setCeremonyMode((v) => !v)}
                className="min-h-[44px] px-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-ink)] hover:border-[var(--green-600)] text-xs sm:text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
              >
                {ceremonyMode ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
                <span>{ceremonyMode ? 'Exit Ceremony Mode' : 'Ceremony Mode'}</span>
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs text-[var(--color-muted)] pt-3 border-t border-[var(--color-border)]">
            <span className="font-mono-tabular">
              Body Hash: {CHARTER_BODY_HASH.slice(0, 20)}…
            </span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums font-semibold text-[var(--green-600)]">
              {activeSignatories.length.toLocaleString('en-KE')} Active Signatories
            </span>
            <span aria-hidden="true">·</span>
            <span>Published {CHARTER_PUBLISHED_AT} · 10 Articles & Schedules A–C</span>
          </div>
        </div>
      </div>

      {/* Big-Screen Ceremony Mode */}
      {ceremonyMode && (
        <section className="rounded-2xl bg-[#0B0B0B] text-white border border-neutral-800 p-6 sm:p-10 space-y-6">
          <div className="flag-band" aria-hidden="true" />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-3">
              <p className="text-xs font-semibold text-[#7BCB7E]">
                LIVE PUBLIC ADOPTION SESSION · {CHARTER_TAGLINE.toUpperCase()}
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tabular-nums">
                {activeSignatories.length.toLocaleString('en-KE')} Signatories
              </h2>
              <p className="text-sm text-neutral-300">
                Scan the session QR or sign below to join the Independent Candidates Caucus register for 10 August 2027.
              </p>
              <div className="pt-2 space-y-2">
                <p className="text-xs font-semibold text-neutral-400">RECENT SIGNATORIES</p>
                <div className="flex flex-wrap gap-2 text-xs">
                  {publicSignatories.slice(0, 6).map((sig) => (
                    <span
                      key={sig.id}
                      className="px-3 py-1.5 rounded-lg bg-neutral-900 border border-neutral-700 text-neutral-100"
                    >
                      {sig.name} · {sig.countyName}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col items-center justify-center p-6 rounded-2xl bg-white text-black">
              <QrCode className="w-28 h-28 text-black" strokeWidth={1.5} />
              <p className="font-mono-tabular text-xs font-semibold mt-3">
                SESSION: KE-CHARTER-2027
              </p>
              <p className="text-[11px] text-neutral-600 mt-1">
                Verified by SHA-256 Registry
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Document Navigation Tabs */}
      <div
        role="tablist"
        aria-label="Charter sections"
        className="grid grid-cols-2 lg:grid-cols-4 gap-2"
      >
        {tabs.map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTab(item.id)}
              className={`min-h-[46px] px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 text-center leading-tight cursor-pointer transition-colors ${
                active
                  ? 'bg-[var(--green-600)] text-[var(--on-green)] border-[var(--green-600)]'
                  : 'bg-[var(--color-surface-elevated)] text-[var(--color-ink)] border-[var(--color-border)] hover:border-[var(--green-600)]'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Official 2027 Charter Body / Schedules */}
        <div className="lg:col-span-7 space-y-6">
          {activeTab === 'articles' && (
            <>
              {/* Preamble */}
              <section className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-6 space-y-3">
                <p className="text-xs font-semibold uppercase tracking-wide text-[var(--red-600)]">
                  Preamble
                </p>
                <p className="text-sm text-[var(--color-ink)] leading-relaxed">
                  {CHARTER_PREAMBLE.opening}
                </p>
                <div className="space-y-2.5 pt-1">
                  {CHARTER_PREAMBLE.clauses.map((clause) => (
                    <p key={clause.lead} className="text-sm text-[var(--color-muted)] leading-relaxed">
                      <strong className="text-[var(--color-ink)]">{clause.lead}</strong>{' '}
                      {clause.text}
                    </p>
                  ))}
                </div>
                <p className="text-sm font-semibold text-[var(--color-ink)] pt-2 border-t border-[var(--color-border)]">
                  {CHARTER_PREAMBLE.closing}
                </p>
              </section>

              {/* Why Independence Is Worth Choosing */}
              <section className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-6 space-y-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-[var(--green-600)]">
                    The Case for Independence
                  </p>
                  <h2 className="font-display text-xl font-bold text-[var(--color-ink)] mt-0.5">
                    Why Independence Is Worth Choosing
                  </h2>
                </div>
                <div className="divide-y divide-[var(--color-border)]">
                  {CHARTER_WHY_CHOOSE.map((reason) => (
                    <div key={reason.num} className="py-3 first:pt-0 last:pb-0 space-y-1">
                      <p className="text-sm font-bold text-[var(--color-ink)]">
                        {reason.num}. {reason.title}
                      </p>
                      <p className="text-sm text-[var(--color-muted)] leading-relaxed">
                        {reason.text}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Articles 1–10 */}
              <div className="space-y-4">
                <h2 className="font-display text-xl font-bold text-[var(--color-ink)]">
                  {lang === 'en' ? 'Articles 1 to 10' : 'Vifungu vya 1 hadi 10'}
                </h2>
                {CHARTER_ARTICLES.map((art) => (
                  <article
                    key={art.code}
                    className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-5 sm:p-6 space-y-3"
                  >
                    <div className="flex items-center justify-between text-xs text-[var(--color-muted)]">
                      <span className="font-mono-tabular font-semibold text-[var(--green-600)]">
                        {art.code}
                      </span>
                      {art.sections && (
                        <span>{art.sections.length} clauses</span>
                      )}
                    </div>
                    <h3 className="font-display text-lg font-bold text-[var(--color-ink)]">
                      {t(art.title, lang)}
                    </h3>
                    {lang === 'sw' && (
                      <p className="text-sm text-[var(--color-muted)] leading-relaxed">
                        {art.body.sw}
                      </p>
                    )}

                    {art.sections && art.sections.length > 0 ? (
                      <div className="space-y-3 pt-1">
                        {art.sections.map((sec) => (
                          <div key={sec.code} className="text-sm leading-relaxed space-y-1.5">
                            <p className="text-[var(--color-muted)]">
                              <strong className="font-mono-tabular text-[var(--color-ink)]">
                                {sec.code}
                              </strong>{' '}
                              <strong className="text-[var(--color-ink)]">{sec.heading}</strong>{' '}
                              {sec.text}
                            </p>
                            {sec.bullets && (
                              <ul className="list-disc pl-5 space-y-1 text-[var(--color-muted)]">
                                {sec.bullets.map((b, idx) => (
                                  <li key={idx}>{b}</li>
                                ))}
                              </ul>
                            )}
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-sm text-[var(--color-muted)] leading-relaxed">
                        {t(art.body, lang)}
                      </p>
                    )}
                  </article>
                ))}
              </div>
            </>
          )}

          {/* Schedule A: The Independents' Pledge to Voters */}
          {activeTab === 'schedule_a' && (
            <section className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-6 sm:p-8 space-y-5">
              <div className="space-y-1">
                <p className="text-xs font-semibold uppercase tracking-wide text-[var(--green-600)]">
                  Schedule A · Display this page. Hand it out. Hold us to it.
                </p>
                <h2 className="font-display text-2xl font-bold text-[var(--color-ink)]">
                  The Independents’ Pledge to Voters
                </h2>
                <p className="text-sm text-[var(--color-muted)]">
                  As an Independent candidate who has signed the Independents Charter, I promise you:
                </p>
              </div>
              <ol className="divide-y divide-[var(--color-border)] border border-[var(--color-border)] rounded-xl">
                {CHARTER_SCHEDULE_A.map((pledge, idx) => (
                  <li key={idx} className="p-4 flex items-start gap-3 text-sm leading-relaxed">
                    <span className="font-mono-tabular font-bold text-[var(--green-600)] shrink-0">
                      {idx + 1}.
                    </span>
                    <span className="text-[var(--color-ink)]">{pledge}</span>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {/* Schedule B: The Independents' Rights Agenda */}
          {activeTab === 'schedule_b' && (
            <section className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-6 sm:p-8 space-y-5">
              <div className="space-y-1">
                <p className="text-xs font-semibold uppercase tracking-wide text-[var(--red-600)]">
                  Schedule B · Referenced in Article 5.2
                </p>
                <h2 className="font-display text-2xl font-bold text-[var(--color-ink)]">
                  The Independents’ Rights Agenda
                </h2>
                <p className="text-sm text-[var(--color-muted)]">
                  The signatories will advocate for a fair and level playing field—not special privilege—across the following eleven reforms:
                </p>
              </div>
              <div className="divide-y divide-[var(--color-border)] border border-[var(--color-border)] rounded-xl">
                {CHARTER_SCHEDULE_B.map((item) => (
                  <div key={item.num} className="p-4 space-y-1">
                    <p className="text-sm font-bold text-[var(--color-ink)]">
                      <span className="font-mono-tabular text-[var(--green-600)] mr-1.5">
                        {item.num}.
                      </span>
                      {item.title}
                    </p>
                    <p className="text-sm text-[var(--color-muted)] leading-relaxed">
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Schedule C: The Promise Register (Template) */}
          {activeTab === 'schedule_c' && (
            <section className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-6 sm:p-8 space-y-5">
              <div className="space-y-1">
                <p className="text-xs font-semibold uppercase tracking-wide text-[var(--green-600)]">
                  Schedule C · Referenced in Article 6.2 & Article 7.1
                </p>
                <h2 className="font-display text-2xl font-bold text-[var(--color-ink)]">
                  The Promise Register (Template)
                </h2>
                <p className="text-sm text-[var(--color-muted)]">
                  Each signatory will keep a public register in the following form and update it at least every six months.
                </p>
              </div>

              <div className="overflow-x-auto border border-[var(--color-border)] rounded-xl">
                <table className="w-full text-xs">
                  <thead>
                    <tr className="border-b border-[var(--color-border)] bg-[var(--color-surface)] text-left text-[var(--color-muted)]">
                      <th className="p-3">No.</th>
                      <th className="p-3">Promise (plain language)</th>
                      <th className="p-3">Office power it relies on</th>
                      <th className="p-3">Target & measure</th>
                      <th className="p-3">Deadline</th>
                      <th className="p-3">Budget & source</th>
                      <th className="p-3">Status</th>
                      <th className="p-3">Evidence</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--color-border)] text-[var(--color-muted)]">
                    {[1, 2, 3].map((row) => (
                      <tr key={row}>
                        <td className="p-3 font-mono-tabular font-semibold text-[var(--color-ink)]">
                          {row}
                        </td>
                        <td className="p-3">—</td>
                        <td className="p-3">—</td>
                        <td className="p-3">—</td>
                        <td className="p-3">—</td>
                        <td className="p-3">—</td>
                        <td className="p-3">Not started / In progress / Done / Blocked</td>
                        <td className="p-3">—</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] p-4 space-y-2 text-xs">
                <p className="font-semibold text-[var(--color-ink)]">Status Guide</p>
                <div className="space-y-1.5 text-[var(--color-muted)]">
                  {CHARTER_SCHEDULE_C_STATUS_GUIDE.map((g) => (
                    <p key={g.status}>
                      <strong className="text-[var(--color-ink)]">{g.status}:</strong> {g.meaning}
                    </p>
                  ))}
                </div>
              </div>
            </section>
          )}
        </div>

        {/* Right: Signature Page Form (PDF p. 14), Certificate & Registry Verifier */}
        <div className="lg:col-span-5 space-y-6">
          {state.minimalView ? (
            <section
              aria-label="Charter signing deactivated"
              className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-6 space-y-3"
            >
              <div className="flex items-center gap-2 text-[var(--red-600)]">
                <Lock className="w-5 h-5 shrink-0" />
                <h2 className="font-display text-xl font-bold text-[var(--color-ink)]">
                  {lang === 'en' ? 'Signature Page — Deactivated' : 'Ukurasa wa Sahihi — Umezimwa'}
                </h2>
              </div>
              <p className="text-sm text-[var(--color-muted)] leading-relaxed">
                {lang === 'en'
                  ? 'Signing The Independents Charter 2027 is temporarily deactivated while Minimal View mode is on. You can still read the full Charter, Schedules A–C, and download the official PDF.'
                  : 'Kutia sahihi Mkataba wa Wahuru 2027 kumesitishwa kwa muda wakati hali ya Minimal View imewashwa. Bado unaweza kusoma Mkataba wote, Ratiba A–C, na kupakua PDF rasmi.'}
              </p>
              <div className="pt-2 border-t border-[var(--color-border)]">
                <a
                  href={CHARTER_PDF_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--green-600)] hover:underline"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Official Charter 2027 PDF</span>
                </a>
              </div>
            </section>
          ) : (
            <form
              onSubmit={handleSignSubmit}
              className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-6 space-y-4"
            >
            <div className="flex items-center gap-2">
              <FileCheck2 className="w-5 h-5 text-[var(--green-600)]" />
              <h2 className="font-display text-xl font-bold text-[var(--color-ink)]">
                {lang === 'en' ? 'Signature Page — Charter 2027' : 'Ukurasa wa Sahihi — 2027'}
              </h2>
            </div>
            <p className="text-xs text-[var(--color-muted)]">
              Aligned with the official Signature Page of The Independents Charter 2027.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label htmlFor="charter-capacity" className="text-xs font-semibold">
                  Signing Capacity
                </label>
                <select
                  id="charter-capacity"
                  value={capacity}
                  onChange={(e) => setCapacity(e.target.value as CharterSignatory['capacity'])}
                  className="w-full h-11 px-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-paper)] text-[var(--color-ink)] text-sm"
                >
                  <option value="aspirant">Independent Aspirant</option>
                  <option value="leader">Elected Independent</option>
                  <option value="citizen">Citizen (Raia)</option>
                  <option value="organisation">Civil-Society Organisation</option>
                </select>
              </div>

              {(capacity === 'aspirant' || capacity === 'leader') && (
                <div className="space-y-1.5">
                  <label htmlFor="charter-seat" className="text-xs font-semibold">
                    Seat Being Contested
                  </label>
                  <select
                    id="charter-seat"
                    value={seat}
                    onChange={(e) => setSeat(e.target.value as SeatLevel)}
                    className="w-full h-11 px-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-paper)] text-[var(--color-ink)] text-sm"
                  >
                    <option value="mca">Member of County Assembly</option>
                    <option value="mp">Member of National Assembly</option>
                    <option value="woman_rep">Woman Representative</option>
                    <option value="senator">Senator</option>
                    <option value="governor">Governor</option>
                    <option value="president">President</option>
                  </select>
                </div>
              )}
            </div>

            {capacity === 'organisation' && (
              <div className="space-y-1.5">
                <label htmlFor="charter-org" className="text-xs font-semibold">
                  Organisation Name
                </label>
                <input
                  id="charter-org"
                  type="text"
                  value={orgName}
                  onChange={(e) => setOrgName(e.target.value)}
                  placeholder="e.g. Nakuru Civic Trust"
                  className="w-full h-11 px-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-paper)] text-[var(--color-ink)] text-sm"
                />
              </div>
            )}

            <div className="space-y-1.5">
              <label htmlFor="charter-name" className="text-xs font-semibold">
                Full Name
              </label>
              <input
                id="charter-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter full name"
                className="w-full h-11 px-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-paper)] text-[var(--color-ink)] text-sm"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label htmlFor="charter-county" className="text-xs font-semibold">
                  County
                </label>
                <select
                  id="charter-county"
                  value={countyName}
                  onChange={(e) => setCountyName(e.target.value)}
                  className="w-full h-11 px-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-paper)] text-[var(--color-ink)] text-sm"
                >
                  {COUNTIES.map((c) => (
                    <option key={c.id} value={c.name}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-1.5">
                <label htmlFor="charter-ward" className="text-xs font-semibold">
                  Constituency / Ward
                </label>
                <input
                  id="charter-ward"
                  type="text"
                  value={constituencyOrWard}
                  onChange={(e) => setConstituencyOrWard(e.target.value)}
                  placeholder="e.g. Langata / Nairobi West"
                  className="w-full h-11 px-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-paper)] text-[var(--color-ink)] text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label htmlFor="charter-symbol" className="text-xs font-semibold">
                  Independent Symbol (optional)
                </label>
                <input
                  id="charter-symbol"
                  type="text"
                  value={symbolName}
                  onChange={(e) => setSymbolName(e.target.value)}
                  placeholder="If registered with IEBC"
                  className="w-full h-11 px-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-paper)] text-[var(--color-ink)] text-sm"
                />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="charter-contact" className="text-xs font-semibold">
                  Telephone / Email
                </label>
                <input
                  id="charter-contact"
                  type="text"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="+2547..."
                  className="w-full h-11 px-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-paper)] text-[var(--color-ink)] text-sm"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="charter-witness" className="text-xs font-semibold">
                Witnessed By (optional)
              </label>
              <input
                id="charter-witness"
                type="text"
                value={witnessName}
                onChange={(e) => setWitnessName(e.target.value)}
                placeholder="Witness full name"
                className="w-full h-11 px-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-paper)] text-[var(--color-ink)] text-sm"
              />
            </div>

            {/* Interactive Signature Pad */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold">
                  Draw Signature (Optional){hasDrawn ? ' · Captured' : ''}
                </span>
                <button
                  type="button"
                  onClick={clearSignaturePad}
                  className="text-xs text-[var(--color-muted)] hover:text-[var(--color-ink)] inline-flex items-center gap-1 cursor-pointer"
                >
                  <Eraser className="w-3.5 h-3.5" />
                  Clear
                </button>
              </div>
              <canvas
                ref={canvasRef}
                width={380}
                height={110}
                onPointerDown={startDraw}
                onPointerMove={moveDraw}
                onPointerUp={endDraw}
                onPointerLeave={endDraw}
                aria-label="Signature drawing pad"
                className="w-full h-[110px] rounded-xl border border-dashed border-[var(--color-border)] bg-white cursor-crosshair touch-none"
              />
            </div>

            <label className="flex items-start gap-2.5 text-xs cursor-pointer">
              <input
                type="checkbox"
                checked={isPublic}
                onChange={(e) => setIsPublic(e.target.checked)}
                className="mt-0.5 w-4 h-4 accent-[var(--green-600)]"
              />
              <span>List my name and county on the public Signatory Wall (opt-in, Art. 10.3).</span>
            </label>

            <label className="flex items-start gap-2.5 text-xs cursor-pointer">
              <input
                type="checkbox"
                checked={confirmedRead}
                onChange={(e) => setConfirmedRead(e.target.checked)}
                className="mt-0.5 w-4 h-4 accent-[var(--green-600)]"
              />
              <span>
                I confirm that I have read and understood The Independents Charter 2027, and I freely commit to uphold it, to support my fellow Independents, to protect the independence of all, to work for the rights of Independent candidates, to keep my promises to the people of Kenya, and to accept accountability for them.
              </span>
            </label>

            {formError && (
              <p role="alert" className="text-xs font-semibold text-[var(--red-600)]">
                {formError}
              </p>
            )}

            <button
              type="submit"
              className="w-full min-h-[46px] rounded-xl bg-[var(--green-600)] hover:bg-[var(--green-700)] text-[var(--on-green)] text-sm font-semibold transition-colors cursor-pointer"
            >
              Sign Charter 2027 & Issue Pledge Card
            </button>
          </form>
          )}

          {/* Generated Charter Pledge Card */}
          {activeCertificate && (
            <div className="rounded-2xl border-2 border-[var(--green-600)] bg-[var(--color-surface-elevated)] p-6 space-y-3">
              <div className="flag-band" aria-hidden="true" />
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-[var(--green-600)] font-semibold text-xs">
                  <Award className="w-4 h-4" />
                  <span>CHARTER PLEDGE CARD ISSUED</span>
                </div>
                <span className="font-mono-tabular text-[11px] text-[var(--color-muted)]">
                  2027 Edition
                </span>
              </div>
              <h3 className="font-display text-lg font-bold text-[var(--color-ink)]">
                {activeCertificate.name}
              </h3>
              <p className="text-xs text-[var(--color-muted)] capitalize">
                {activeCertificate.capacity}
                {activeCertificate.seat ? ` · ${activeCertificate.seat.replace('_', ' ')}` : ''} ·{' '}
                {activeCertificate.countyName}
                {activeCertificate.constituencyOrWard
                  ? ` (${activeCertificate.constituencyOrWard})`
                  : ''}
              </p>
              <p className="font-mono-tabular text-[11px] break-all p-2.5 rounded-lg bg-[var(--color-surface)] border border-[var(--color-border)]">
                Hash: {activeCertificate.signatureHash}
              </p>
              <div className="flex items-center justify-between pt-1">
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--green-600)]">
                  <CheckCircle2 className="w-4 h-4" />
                  Valid & Audited (Caucus Member)
                </span>
                <button
                  type="button"
                  onClick={() => withdrawCharterSignature(activeCertificate.id)}
                  className="text-xs text-[var(--red-600)] underline cursor-pointer"
                >
                  Withdraw Signature
                </button>
              </div>
            </div>
          )}

          {/* Hash Verifier & Public Signatory Wall */}
          <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-6 space-y-4">
            <h3 className="font-display text-lg font-bold flex items-center gap-2 text-[var(--color-ink)]">
              <ShieldCheck className="w-5 h-5 text-[var(--green-600)]" />
              Verify Signature or Browse Registry
            </h3>

            <div className="relative">
              <Search className="w-4 h-4 text-[var(--color-muted)] absolute left-3 top-3.5" />
              <input
                type="text"
                value={verifyQuery}
                onChange={(e) => setVerifyQuery(e.target.value)}
                placeholder="Paste SHA-256 signature hash prefix…"
                aria-label="Verify signature hash"
                className="w-full h-11 pl-9 pr-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-paper)] text-[var(--color-ink)] text-xs font-mono-tabular"
              />
            </div>

            {verifyQuery.trim() && (
              <div className="p-3 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] text-xs">
                {verifiedMatch ? (
                  <div className="space-y-1">
                    <p className="font-semibold text-[var(--green-600)]">
                      {verifiedMatch.withdrawnAt
                        ? 'Status: Withdrawn (Audit trail preserved)'
                        : 'Status: Valid Charter 2027 Signature'}
                    </p>
                    <p>
                      {verifiedMatch.name} · {verifiedMatch.capacity} · {verifiedMatch.countyName}
                    </p>
                  </div>
                ) : (
                  <p className="text-[var(--red-600)] font-medium">
                    No signature record matches that hash prefix.
                  </p>
                )}
              </div>
            )}

            <div className="divide-y divide-[var(--color-border)] max-h-64 overflow-y-auto">
              {publicSignatories.map((sig) => (
                <div key={sig.id} className="py-2.5 flex items-center justify-between gap-2 text-xs">
                  <div>
                    <p className="font-semibold text-[var(--color-ink)]">{sig.name}</p>
                    <p className="text-[var(--color-muted)] capitalize">
                      {sig.capacity} · {sig.countyName}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setVerifyQuery(sig.signatureHash.slice(0, 12))}
                    className="font-mono-tabular text-[11px] text-[var(--green-600)] hover:underline cursor-pointer"
                  >
                    {sig.signatureHash.slice(0, 10)}…
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
