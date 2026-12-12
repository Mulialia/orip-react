'use client';

import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  Building2,
  CheckCircle2,
  Compass,
  FileWarning,
  Shield,
  Users,
} from 'lucide-react';
import { useAppState } from '@/components/providers/AppStateProvider';
import { UI_COPY, t } from '@/lib/i18n';
import { COUNTIES } from '@/lib/kenya-data';
import {
  evaluateEligibility,
  generateComplianceRoadmap,
} from '@/lib/rules-engine';
import { formatPrivacyCount } from '@/lib/charter';
import type { SeatLevel } from '@/lib/types';

type OripTab = 'register' | 'requirements' | 'guidance' | 'challenges' | 'secretariat';

export function OripView() {
  const { state, submitChallenge, reviewVerification } = useAppState();
  const lang = state.lang;

  const [activeTab, setActiveTab] = useState<OripTab>('requirements');
  const [selectedOffice, setSelectedOffice] = useState<SeatLevel>('mp');
  const [selectedCounty, setSelectedCounty] = useState('Nairobi');

  // Eligibility checker toggles
  const [hasDegree, setHasDegree] = useState(true);
  const [partyWithin90, setPartyWithin90] = useState(false);
  const [publicOfficer, setPublicOfficer] = useState(false);

  // Challenges Register form
  const [chCategory, setChCategory] = useState('Bank Account Opening Delays');
  const [chCounty, setChCounty] = useState('Nairobi');
  const [chDesc, setChDesc] = useState('');
  const [chSeverity, setChSeverity] = useState<1 | 2 | 3 | 4 | 5>(3);
  const [chAnon, setChAnon] = useState(true);
  const [chMessage, setChMessage] = useState('');

  const officeRules = useMemo(
    () => state.rules.filter((r) => r.office === selectedOffice || r.office === null),
    [state.rules, selectedOffice]
  );

  const deterministicRoadmap = useMemo(
    () => generateComplianceRoadmap(selectedOffice, '2026-12-11', state.rules),
    [selectedOffice, state.rules]
  );

  const eligibility = useMemo(
    () =>
      evaluateEligibility({
        office: selectedOffice,
        isKenyanCitizen: true,
        isRegisteredVoter: true,
        hasDegree,
        partyMemberWithin90Days: partyWithin90,
        isPublicOfficerNotResigned: publicOfficer,
      }),
    [selectedOffice, hasDegree, partyWithin90, publicOfficer]
  );

  const handleChallengeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (chDesc.trim().length < 10) {
      setChMessage('Please provide at least 10 characters describing the hurdle.');
      return;
    }
    submitChallenge({
      category: chCategory,
      seat: selectedOffice,
      countyName: chCounty,
      description: chDesc,
      severity: chSeverity,
      anonymous: chAnon,
    });
    setChDesc('');
    setChMessage('Challenge logged to the ORIP register for secretariat triage.');
  };

  const navItems: Array<{ id: OripTab; label: string; icon: React.ComponentType<{ className?: string }> }> = [
    { id: 'register', label: 'Voluntary Register', icon: Building2 },
    { id: 'requirements', label: 'Requirements KB', icon: BookOpen },
    { id: 'guidance', label: 'Nomination Guidance', icon: Compass },
    { id: 'challenges', label: 'Challenges Register', icon: FileWarning },
    { id: 'secretariat', label: 'Secretariat Console', icon: Shield },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* Legal Positioning Banner (Spec §6.3) */}
      <div
        role="note"
        className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 flex items-center gap-3 text-xs sm:text-sm"
      >
        <AlertTriangle className="w-4 h-4 text-[var(--red-600)] shrink-0" />
        <p className="text-[var(--color-ink)] font-medium">
          {t(UI_COPY.disclaimers.orip, lang)}
        </p>
      </div>

      {/* Main Split Layout Matching Mockup Green Sidebar + Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* ORIP Green Sidebar (Desktop) & Horizontal Pills (Mobile) */}
        <aside className="lg:col-span-3 rounded-2xl bg-[#004D00] text-white overflow-hidden">
          <div className="p-5 border-b border-white/15 space-y-1">
            <p className="text-[11px] font-semibold text-[#7BCB7E]">ORIP · KENYA</p>
            <h1 className="font-display text-xl font-bold leading-snug">
              Office of the Registrar of Independent Persons
            </h1>
            <p className="text-xs text-neutral-200 pt-1">
              Target verification turnaround: 5 working days
            </p>
          </div>

          <nav aria-label="ORIP sections" className="p-2 grid grid-cols-2 sm:grid-cols-3 lg:flex lg:flex-col gap-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`min-h-[44px] px-3 py-2.5 rounded-xl text-left text-xs sm:text-sm font-semibold flex items-center gap-2 leading-tight lg:whitespace-nowrap transition-colors cursor-pointer ${
                    active
                      ? 'bg-white text-[#004D00]'
                      : 'text-neutral-100 hover:bg-white/10'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Workspace Content */}
        <div className="lg:col-span-9 space-y-6">
          {/* Tab 1: Voluntary Register */}
          {activeTab === 'register' && (
            <section className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-6 space-y-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h2 className="font-display text-2xl font-bold">Voluntary Register of Independent Persons</h2>
                  <p className="text-sm text-[var(--color-muted)] mt-1">
                    Verified Independents hold active voter registration, non-party status, Integrity Declaration, Funding Disclosure, and a current Charter signature.
                  </p>
                </div>
                <span className="font-mono-tabular text-xs font-semibold text-[var(--green-600)]">
                  SLA: 5 Working Days
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]">
                  <p className="text-xs text-[var(--color-muted)]">Mandate & Governance</p>
                  <p className="font-display text-lg font-bold mt-1">Interim Secretariat</p>
                  <p className="text-xs text-[var(--color-muted)] mt-1">
                    Separation between Secretariat Ops & Integrity Council appeals.
                  </p>
                </div>
                <div className="p-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]">
                  <p className="text-xs text-[var(--color-muted)]">Verified Independents</p>
                  <p className="font-display text-2xl font-bold tabular-nums mt-1 text-[var(--green-600)]">
                    119
                  </p>
                  <p className="text-xs text-[var(--color-muted)] mt-1">Opted-in public profiles</p>
                </div>
                <div className="p-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]">
                  <p className="text-xs text-[var(--color-muted)]">Active Challenges Logged</p>
                  <p className="font-display text-2xl font-bold tabular-nums mt-1 text-[var(--red-600)]">
                    {state.challenges.length}
                  </p>
                  <p className="text-xs text-[var(--color-muted)] mt-1">Tracked for legal referral</p>
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="font-display text-base font-bold">County Aggregate Breakdown</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {COUNTIES.map((c) => (
                    <div
                      key={c.id}
                      className="p-3 rounded-xl border border-[var(--color-border)] flex items-center justify-between text-xs"
                    >
                      <span className="font-semibold">{c.name}</span>
                      <span className="tabular-nums text-[var(--green-600)] font-semibold">
                        {formatPrivacyCount(c.verifiedIndependents, lang)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* Tab 2: Requirements Knowledge Base (Rules Engine Explorer) */}
          {activeTab === 'requirements' && (
            <section className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="font-display text-2xl font-bold">Requirements Explorer</h2>
                  <p className="text-sm text-[var(--color-muted)] mt-1">
                    Versioned Rules Engine with source citations and verification dates. Works offline from cached snapshots.
                  </p>
                </div>

                <div>
                  <label htmlFor="orip-office-select" className="sr-only">
                    Select elective office
                  </label>
                  <select
                    id="orip-office-select"
                    value={selectedOffice}
                    onChange={(e) => setSelectedOffice(e.target.value as SeatLevel)}
                    className="h-11 px-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-paper)] text-sm font-semibold"
                  >
                    <option value="president">President</option>
                    <option value="governor">Governor</option>
                    <option value="senator">Senator</option>
                    <option value="woman_rep">Woman Representative</option>
                    <option value="mp">Member of Parliament (MP)</option>
                    <option value="mca">Member of County Assembly (MCA)</option>
                  </select>
                </div>
              </div>

              <div className="divide-y divide-[var(--color-border)] border border-[var(--color-border)] rounded-xl">
                {officeRules.map((rule) => (
                  <div key={rule.id} className="p-4 space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-display text-base font-bold text-[var(--color-ink)]">
                        {t(rule.label, lang)}
                      </h3>
                      <span className="font-mono-tabular text-xs text-[var(--color-muted)]">
                        Verified {rule.verifiedAt}
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-[var(--green-600)]">
                      {t(rule.displayValue, lang)}
                    </p>
                    <p className="text-xs text-[var(--color-muted)]">
                      Source: {rule.sourceNote} · Effective from {rule.effectiveFrom}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Tab 3: Deterministic Nomination Guidance & Eligibility Checker */}
          {activeTab === 'guidance' && (
            <section className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-6 space-y-6">
              <div>
                <h2 className="font-display text-2xl font-bold">
                  Nomination Guidance & Eligibility Checker
                </h2>
                <p className="text-sm text-[var(--color-muted)] mt-1">
                  Deterministic compliance timeline and constitutional eligibility test powered by the shared Rules Engine.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="guide-office" className="text-xs font-semibold">
                    Office Sought
                  </label>
                  <select
                    id="guide-office"
                    value={selectedOffice}
                    onChange={(e) => setSelectedOffice(e.target.value as SeatLevel)}
                    className="w-full h-11 px-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-paper)] text-sm"
                  >
                    <option value="president">President</option>
                    <option value="governor">Governor</option>
                    <option value="senator">Senator</option>
                    <option value="woman_rep">Woman Rep</option>
                    <option value="mp">MP</option>
                    <option value="mca">MCA</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="guide-county" className="text-xs font-semibold">
                    County
                  </label>
                  <select
                    id="guide-county"
                    value={selectedCounty}
                    onChange={(e) => setSelectedCounty(e.target.value)}
                    className="w-full h-11 px-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-paper)] text-sm"
                  >
                    {COUNTIES.map((c) => (
                      <option key={c.id} value={c.name}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Eligibility Checkboxes */}
              <div className="p-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] space-y-3">
                <h3 className="font-display text-sm font-bold">Quick Constitutional Eligibility Check</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={hasDegree}
                      onChange={(e) => setHasDegree(e.target.checked)}
                      className="w-4 h-4 accent-[var(--green-600)]"
                    />
                    <span>Holds recognised university degree</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={partyWithin90}
                      onChange={(e) => setPartyWithin90(e.target.checked)}
                      className="w-4 h-4 accent-[var(--red-600)]"
                    />
                    <span>Party member within last 90 days</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={publicOfficer}
                      onChange={(e) => setPublicOfficer(e.target.checked)}
                      className="w-4 h-4 accent-[var(--red-600)]"
                    />
                    <span>Serving public officer (not resigned)</span>
                  </label>
                </div>

                <div className="pt-2 border-t border-[var(--color-border)] text-xs space-y-1">
                  <p className={`font-bold ${eligibility.eligible ? 'text-[var(--green-600)]' : 'text-[var(--red-600)]'}`}>
                    {eligibility.eligible
                      ? `Eligible to pursue ${selectedOffice.toUpperCase()} nomination in ${selectedCounty}`
                      : 'Eligibility Blocker Detected'}
                  </p>
                  {eligibility.blockers.map((b, i) => (
                    <p key={i} className="text-[var(--red-600)]">
                      • {b}
                    </p>
                  ))}
                  {eligibility.warnings.map((w, i) => (
                    <p key={i} className="text-[var(--color-muted)]">
                      • {w}
                    </p>
                  ))}
                  <p className="text-[var(--color-muted)] pt-1">
                    Citations: {eligibility.citations.join(' · ')}
                  </p>
                </div>
              </div>

              {/* Deterministic Checklist */}
              <div className="space-y-3">
                <h3 className="font-display text-base font-bold">
                  Personalised Statutory Checklist ({selectedOffice.toUpperCase()} · {selectedCounty})
                </h3>
                <div className="divide-y divide-[var(--color-border)] border border-[var(--color-border)] rounded-xl">
                  {deterministicRoadmap.map((item) => (
                    <div key={item.id} className="p-4 flex items-center justify-between gap-4 text-sm">
                      <div>
                        <p className="font-semibold">{t(item.title, lang)}</p>
                        <p className="text-xs text-[var(--color-muted)] mt-0.5">{item.sourceNote}</p>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="font-mono-tabular text-xs font-bold text-[var(--red-600)]">
                          {item.dueDate}
                        </p>
                        <p className="font-mono-tabular text-[11px] text-[var(--color-muted)]">
                          {item.daysRemaining}d left
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* Tab 4: Challenges Register */}
          {activeTab === 'challenges' && (
            <section className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
              <form
                onSubmit={handleChallengeSubmit}
                className="xl:col-span-5 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-6 space-y-4"
              >
                <h2 className="font-display text-xl font-bold">Report an Institutional Challenge</h2>
                <p className="text-xs text-[var(--color-muted)]">
                  Document administrative hurdles faced by independent aspirants for legal referral and public advocacy.
                </p>

                <div className="space-y-1.5">
                  <label htmlFor="ch-cat" className="text-xs font-semibold">Category</label>
                  <select
                    id="ch-cat"
                    value={chCategory}
                    onChange={(e) => setChCategory(e.target.value)}
                    className="w-full h-11 px-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-paper)] text-sm"
                  >
                    <option>Bank Account Opening Delays</option>
                    <option>Signature Verification Clarity</option>
                    <option>Public Venue Access</option>
                    <option>Harassment or Intimidation</option>
                    <option>Media & Debate Exclusion</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <label htmlFor="ch-county" className="text-xs font-semibold">County</label>
                    <select
                      id="ch-county"
                      value={chCounty}
                      onChange={(e) => setChCounty(e.target.value)}
                      className="w-full h-11 px-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-paper)] text-sm"
                    >
                      {COUNTIES.map((c) => (
                        <option key={c.id} value={c.name}>{c.name}</option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="ch-sev" className="text-xs font-semibold">Severity (1–5)</label>
                    <select
                      id="ch-sev"
                      value={chSeverity}
                      onChange={(e) => setChSeverity(Number(e.target.value) as 1 | 2 | 3 | 4 | 5)}
                      className="w-full h-11 px-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-paper)] text-sm"
                    >
                      <option value={5}>5 — Critical</option>
                      <option value={4}>4 — High</option>
                      <option value={3}>3 — Moderate</option>
                      <option value={2}>2 — Low</option>
                      <option value={1}>1 — Note</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="ch-desc" className="text-xs font-semibold">Description</label>
                  <textarea
                    id="ch-desc"
                    rows={3}
                    value={chDesc}
                    onChange={(e) => setChDesc(e.target.value)}
                    placeholder="Describe what happened, the agency involved, and date…"
                    className="w-full p-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-paper)] text-sm"
                  />
                </div>

                <label className="flex items-center gap-2 text-xs cursor-pointer">
                  <input
                    type="checkbox"
                    checked={chAnon}
                    onChange={(e) => setChAnon(e.target.checked)}
                    className="w-4 h-4 accent-[var(--green-600)]"
                  />
                  <span>Submit anonymously (strips identity & EXIF metadata)</span>
                </label>

                {chMessage && (
                  <p className="text-xs font-semibold text-[var(--green-600)]">{chMessage}</p>
                )}

                <button
                  type="submit"
                  className="w-full min-h-[44px] rounded-xl bg-[var(--green-600)] hover:bg-[var(--green-700)] text-[var(--on-green)] text-sm font-semibold cursor-pointer"
                >
                  Log Challenge Report
                </button>
              </form>

              <div className="xl:col-span-7 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-6 space-y-4">
                <h3 className="font-display text-lg font-bold">Documented Challenges ({state.challenges.length})</h3>
                <div className="divide-y divide-[var(--color-border)]">
                  {state.challenges.map((ch) => (
                    <div key={ch.id} className="py-3.5 space-y-1">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span className="font-bold text-[var(--color-ink)]">{ch.category}</span>
                        <span className="font-mono-tabular text-[var(--color-muted)]">
                          {ch.countyName} · Severity {ch.severity}/5 · {ch.status.toUpperCase()}
                        </span>
                      </div>
                      <p className="text-sm text-[var(--color-muted)]">{ch.description}</p>
                      <p className="text-[11px] text-[var(--color-muted)]">
                        {ch.anonymous ? 'Reporter: Protected Anonymous' : 'Reporter: Verified Member'} · {ch.createdAt}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* Tab 5: Secretariat Console */}
          {activeTab === 'secretariat' && (
            <section className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-6 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-display text-2xl font-bold">Secretariat Console</h2>
                  <p className="text-sm text-[var(--color-muted)]">
                    Two-person verification review queue & immutable audit log (MFA-protected staff tools).
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--green-600)]">
                  <Users className="w-4 h-4" />
                  ORIP Officer Mode
                </span>
              </div>

              <div className="space-y-3">
                <h3 className="font-display text-base font-bold">Verification Queue</h3>
                <div className="divide-y divide-[var(--color-border)] border border-[var(--color-border)] rounded-xl">
                  {state.verifications.map((item) => (
                    <div
                      key={item.id}
                      className="p-4 flex flex-wrap items-center justify-between gap-4 text-sm"
                    >
                      <div>
                        <p className="font-bold">{item.applicantName}</p>
                        <p className="text-xs text-[var(--color-muted)] capitalize">
                          {item.seat} · {item.countyName} · {item.kind.replace(/_/g, ' ')} · Submitted {item.submittedAt}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono-tabular font-semibold uppercase mr-2">
                          {item.status}
                        </span>
                        {item.status !== 'approved' && (
                          <button
                            type="button"
                            onClick={() => reviewVerification(item.id, 'approved')}
                            className="px-3 py-1.5 rounded-lg bg-[var(--green-600)] text-[var(--on-green)] text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            Approve
                          </button>
                        )}
                        {item.status !== 'rejected' && (
                          <button
                            type="button"
                            onClick={() => reviewVerification(item.id, 'rejected')}
                            className="px-3 py-1.5 rounded-lg border border-[var(--red-600)] text-[var(--red-600)] text-xs font-semibold cursor-pointer"
                          >
                            Reject
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="font-display text-base font-bold">Append-Only Audit Log</h3>
                <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] divide-y divide-[var(--color-border)] max-h-56 overflow-y-auto">
                  {state.auditLog.map((log) => (
                    <div key={log.id} className="px-4 py-2.5 flex items-center justify-between gap-4 text-xs">
                      <div>
                        <span className="font-semibold">{log.actor}</span> — {log.action}
                      </div>
                      <span className="font-mono-tabular text-[var(--color-muted)] shrink-0">
                        {log.timestamp}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
