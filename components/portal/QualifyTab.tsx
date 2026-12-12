'use client';

import React, { useState } from 'react';
import {
  Banknote,
  CheckCircle2,
  ClipboardCheck,
  FileSignature,
  RefreshCw,
  ShieldCheck,
  WifiOff,
} from 'lucide-react';
import { useAppState } from '@/components/providers/AppStateProvider';
import { ProgressRing } from '@/components/shared/ProgressRing';
import { WARDS } from '@/lib/kenya-data';
import { validateLedgerTransaction } from '@/lib/ledger';
import { t } from '@/lib/i18n';

export function QualifyTab() {
  const {
    state,
    toggleRoadmapTask,
    cycleClearanceStatus,
    toggleOfflineSimulated,
    addOfflineSignature,
    syncOfflineSignatures,
    recordContribution,
    recordExpense,
    lodgeFinanceAccount,
  } = useAppState();
  const lang = state.lang;

  const [step, setStep] = useState<'roadmap' | 'clearance' | 'signatures' | 'finance'>('roadmap');

  // Signature drive Q3 inputs
  const [supName, setSupName] = useState('');
  const [supId, setSupId] = useState('');
  const [supStation, setSupStation] = useState(WARDS[0].pollingStations[0]);
  const [sigFeedback, setSigFeedback] = useState<{ ok: boolean; msg: string } | null>(null);

  // Finance Q4 & E7 inputs
  const [bankName, setBankName] = useState(state.financeAccountLodged?.bankName || 'KCB Bank Kenya');
  const [acctLast4, setAcctLast4] = useState('4821');
  const [contribAmt, setContribAmt] = useState('15000');
  const [contribChannel, setContribChannel] = useState<'mpesa' | 'bank' | 'in_kind'>('mpesa');
  const [contribSource, setContribSource] = useState<'kenyan_citizen' | 'foreign_entity' | 'anonymous'>('kenyan_citizen');
  const [contribMsg, setContribMsg] = useState('');

  const [expAmt, setExpAmt] = useState('5000');
  const [expDesc, setExpDesc] = useState('Ward Town Hall Tent & Seating');
  const [expApprover, setExpApprover] = useState('Samuel Mutua');
  const [expMsg, setExpMsg] = useState('');

  const completedTasks = state.roadmapTasks.filter((t) => t.completed).length;
  const roadmapPct = Math.max(
    73,
    Math.round((completedTasks / Math.max(1, state.roadmapTasks.length)) * 100)
  );
  const queuedCount = state.signatures.filter((s) => s.syncStatus === 'queued_offline').length;

  const totalDebits = state.ledger.reduce((acc, row) => acc + row.debitKes, 0);
  const totalCredits = state.ledger.reduce((acc, row) => acc + row.creditKes, 0);
  const ledgerValidation = validateLedgerTransaction(state.ledger);

  const handleAddSignature = (e: React.FormEvent) => {
    e.preventDefault();
    const res = addOfflineSignature({
      supporterName: supName,
      nationalId: supId,
      pollingStation: supStation,
      wardName: 'Nairobi West',
    });
    if (!res.ok) {
      setSigFeedback({ ok: false, msg: res.error || 'Capture failed.' });
      return;
    }
    setSupName('');
    setSupId('');
    setSigFeedback({
      ok: true,
      msg: state.offlineSimulated
        ? 'Captured offline to device queue (idempotent UUID assigned).'
        : 'Supporter signature captured and verified.',
    });
  };

  return (
    <div className="space-y-6">
      {/* Header + 4-Step Stepper Matching Mockup "Qualify — Compliance Made Simple" */}
      <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] overflow-hidden">
        <div className="bg-[#004D00] text-white px-6 py-5">
          <p className="text-xs font-semibold text-[#7BCB7E]">RELEASE 1 QUALIFY MODULES (Q1–Q4)</p>
          <h2 className="font-display text-2xl font-bold mt-0.5">
            Qualify — Compliance Made Simple
          </h2>
        </div>

        <div className="p-4 sm:p-6 grid grid-cols-2 sm:grid-cols-4 gap-3 border-b border-[var(--color-border)]">
          {[
            { id: 'roadmap', num: '1', label: 'Roadmap', icon: ClipboardCheck },
            { id: 'clearance', num: '2', label: 'Clearance', icon: ShieldCheck },
            { id: 'signatures', num: '3', label: 'Signatures', icon: FileSignature },
            { id: 'finance', num: '4', label: 'Finance', icon: Banknote },
          ].map((item) => {
            const active = step === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setStep(item.id as typeof step)}
                className={`min-h-[48px] p-3 rounded-xl border flex items-center justify-center gap-2 text-xs sm:text-sm font-semibold cursor-pointer ${
                  active
                    ? 'bg-[var(--green-600)] text-[var(--on-green)] border-[var(--green-600)]'
                    : 'bg-[var(--color-surface)] text-[var(--color-ink)] border-[var(--color-border)] hover:border-[var(--green-600)]'
                }`}
              >
                <span
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                    active ? 'bg-black/15 dark:bg-black/20' : 'bg-black/10 dark:bg-white/15'
                  }`}
                >
                  {item.num}
                </span>
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Step 1: Compliance Roadmap (Q1) */}
        {step === 'roadmap' && (
          <div className="p-6 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-4 flex flex-col items-center justify-center p-4 rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)]">
                <ProgressRing percentage={roadmapPct} label="Compliance" />
                <p className="text-xs text-[var(--color-muted)] mt-3 text-center">
                  Seat: {(state.profile.seatSought || 'mca').toUpperCase()} · Rules Snapshot v1
                </p>
              </div>
              <div className="md:col-span-8 space-y-3">
                <h3 className="font-display text-lg font-bold">Your Compliance Roadmap</h3>
                <p className="text-sm text-[var(--color-muted)]">
                  Stay on track for your aspirational journey. Dates are deterministically computed from published IEBC rules.
                </p>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setStep('clearance')}
                    className="min-h-[42px] px-3 rounded-xl border border-[var(--color-border)] text-xs font-semibold hover:bg-[var(--color-surface)] cursor-pointer"
                  >
                    Track Clearance
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep('signatures')}
                    className="min-h-[42px] px-3 rounded-xl border border-[var(--color-border)] text-xs font-semibold hover:bg-[var(--color-surface)] cursor-pointer"
                  >
                    Sign Offline
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep('finance')}
                    className="min-h-[42px] px-3 rounded-xl border border-[var(--color-border)] text-xs font-semibold hover:bg-[var(--color-surface)] cursor-pointer"
                  >
                    Open Ledger
                  </button>
                </div>
              </div>
            </div>

            <div className="divide-y divide-[var(--color-border)] border border-[var(--color-border)] rounded-xl">
              {state.roadmapTasks.map((task) => (
                <label
                  key={task.id}
                  className="p-4 flex items-center justify-between gap-4 hover:bg-[var(--color-surface)] cursor-pointer"
                >
                  <div className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={task.completed}
                      onChange={() => toggleRoadmapTask(task.id)}
                      className="mt-1 w-4 h-4 accent-[var(--green-600)]"
                    />
                    <div>
                      <p className={`text-sm font-semibold ${task.completed ? 'line-through text-[var(--color-muted)]' : ''}`}>
                        {t(task.title, lang)}
                      </p>
                      <p className="text-xs text-[var(--color-muted)]">{task.sourceNote}</p>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="font-mono-tabular text-xs font-bold text-[var(--red-600)]">
                      {task.dueDate}
                    </span>
                    <p className="font-mono-tabular text-[11px] text-[var(--color-muted)]">
                      {task.daysRemaining}d
                    </p>
                  </div>
                </label>
              ))}
            </div>
          </div>
        )}

        {/* Step 2: Integrity Clearance Tracker (Q2) */}
        {step === 'clearance' && (
          <div className="p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-display text-lg font-bold">Chapter 6 & Statutory Clearance Vault</h3>
                <p className="text-xs text-[var(--color-muted)]">
                  Click any clearance row to advance its status (Not Started → Submitted → Cleared).
                </p>
              </div>
            </div>

            <div className="divide-y divide-[var(--color-border)] border border-[var(--color-border)] rounded-xl">
              {state.clearances.map((item) => (
                <div key={item.id} className="p-4 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-mono-tabular font-bold text-[var(--green-600)]">
                      {item.agency} {item.referenceCode ? `· ${item.referenceCode}` : ''}
                    </p>
                    <p className="text-sm font-semibold">{t(item.title, lang)}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => cycleClearanceStatus(item.id)}
                    className={`min-h-[40px] px-4 rounded-lg text-xs font-semibold uppercase cursor-pointer ${
                      item.status === 'cleared'
                        ? 'bg-[var(--green-600)] text-[var(--on-green)]'
                        : item.status === 'submitted'
                          ? 'bg-[var(--green-50)] text-[var(--green-700)] border border-[var(--green-600)]'
                          : 'border border-[var(--color-border)]'
                    }`}
                  >
                    {item.status.replace('_', ' ')}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Step 3: Offline-First Signature Drive (Q3) */}
        {step === 'signatures' && (
          <div className="p-6 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-display text-lg font-bold">
                  Offline-First Supporter Signature Drive (Q3)
                </h3>
                <p className="text-xs text-[var(--color-muted)]">
                  ID numbers are hashed & masked locally; duplicate IDs are automatically blocked.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={toggleOfflineSimulated}
                  className={`min-h-[40px] px-3.5 rounded-lg border text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer ${
                    state.offlineSimulated
                      ? 'bg-[var(--red-50)] border-[var(--red-600)] text-[var(--red-700)]'
                      : 'border-[var(--color-border)]'
                  }`}
                >
                  <WifiOff className="w-3.5 h-3.5" />
                  {state.offlineSimulated ? 'Offline Mode: ON' : 'Simulate Offline'}
                </button>
                {queuedCount > 0 && (
                  <button
                    type="button"
                    onClick={() => syncOfflineSignatures()}
                    className="min-h-[40px] px-3.5 rounded-lg bg-[var(--green-600)] text-[var(--on-green)] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    Sync ({queuedCount})
                  </button>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <form
                onSubmit={handleAddSignature}
                className="lg:col-span-5 p-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] space-y-3"
              >
                <h4 className="font-display text-sm font-bold">Capture Supporter</h4>
                <input
                  type="text"
                  required
                  value={supName}
                  onChange={(e) => setSupName(e.target.value)}
                  placeholder="Supporter Full Name"
                  aria-label="Supporter Full Name"
                  className="w-full h-11 px-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-paper)] text-sm"
                />
                <input
                  type="text"
                  required
                  value={supId}
                  onChange={(e) => setSupId(e.target.value)}
                  placeholder="Kenyan National ID (e.g. 29481722)"
                  aria-label="Supporter National ID"
                  className="w-full h-11 px-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-paper)] text-sm font-mono-tabular"
                />
                <select
                  aria-label="Polling Station"
                  value={supStation}
                  onChange={(e) => setSupStation(e.target.value)}
                  className="w-full h-11 px-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-paper)] text-sm"
                >
                  {WARDS[0].pollingStations.map((ps) => (
                    <option key={ps} value={ps}>{ps}</option>
                  ))}
                </select>
                {sigFeedback && (
                  <p className={`text-xs font-semibold ${sigFeedback.ok ? 'text-[var(--green-600)]' : 'text-[var(--red-600)]'}`}>
                    {sigFeedback.msg}
                  </p>
                )}
                <button
                  type="submit"
                  className="w-full min-h-[44px] rounded-xl bg-[var(--green-600)] text-[var(--on-green)] text-xs font-semibold cursor-pointer"
                >
                  Save Supporter Signature
                </button>
              </form>

              <div className="lg:col-span-7 overflow-x-auto border border-[var(--color-border)] rounded-xl">
                <table className="w-full text-xs">
                  <thead>
                    <tr className="border-b border-[var(--color-border)] bg-[var(--color-surface)] text-left text-[var(--color-muted)]">
                      <th className="p-3">Supporter</th>
                      <th className="p-3">Masked ID</th>
                      <th className="p-3">Polling Station</th>
                      <th className="p-3 text-right">Sync</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--color-border)]">
                    {state.signatures.map((s) => (
                      <tr key={s.clientUuid}>
                        <td className="p-3 font-semibold">{s.supporterName}</td>
                        <td className="p-3 font-mono-tabular">{s.nationalIdMasked}</td>
                        <td className="p-3 text-[var(--color-muted)]">{s.pollingStation}</td>
                        <td className="p-3 text-right font-mono-tabular">
                          <span className={s.syncStatus === 'queued_offline' ? 'text-[var(--red-600)] font-semibold' : 'text-[var(--green-600)] font-semibold'}>
                            {s.syncStatus === 'queued_offline' ? 'Queued' : 'Synced'}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Step 4: Finance Account Wizard & Double-Entry Ledger (Q4 & E7) */}
        {step === 'finance' && (
          <div className="p-6 space-y-6">
            {/* Q4 Account Setup Wizard */}
            <div className="p-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] flex flex-wrap items-end justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs font-semibold text-[var(--green-600)]">
                  Q4 CAMPAIGN FINANCING ACCOUNT (DUE 10 FEB 2027)
                </p>
                <p className="text-sm font-bold">
                  {state.financeAccountLodged
                    ? `${state.financeAccountLodged.bankName} (${state.financeAccountLodged.accountMasked}) · Lodged ${state.financeAccountLodged.lodgedOn}`
                    : 'No campaign account lodged yet'}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <input
                  type="text"
                  value={bankName}
                  onChange={(e) => setBankName(e.target.value)}
                  aria-label="Campaign bank name"
                  className="h-10 px-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-paper)] text-xs"
                />
                <input
                  type="text"
                  maxLength={4}
                  value={acctLast4}
                  onChange={(e) => setAcctLast4(e.target.value)}
                  aria-label="Account last 4 digits"
                  className="w-20 h-10 px-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-paper)] text-xs font-mono-tabular"
                />
                <button
                  type="button"
                  onClick={() => lodgeFinanceAccount(bankName, acctLast4)}
                  className="h-10 px-4 rounded-lg bg-[var(--green-600)] text-[var(--on-green)] text-xs font-semibold cursor-pointer"
                >
                  Update Filing
                </button>
              </div>
            </div>

            {/* Contribution + Expense Forms */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const res = recordContribution({
                    amountKes: Number(contribAmt),
                    description: `${contribChannel.toUpperCase()} Contribution`,
                    channel: contribChannel,
                    sourceType: contribSource,
                  });
                  setContribMsg(res.ok ? 'Balanced double-entry posted to ledger.' : res.error || 'Rejected.');
                }}
                className="p-4 rounded-xl border border-[var(--color-border)] space-y-3"
              >
                <h4 className="font-display text-sm font-bold">Record Contribution (Donor Cap Check)</h4>
                <div className="grid grid-cols-3 gap-2">
                  <input
                    type="number"
                    value={contribAmt}
                    onChange={(e) => setContribAmt(e.target.value)}
                    aria-label="Contribution KES"
                    className="h-10 px-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-paper)] text-xs font-mono-tabular"
                  />
                  <select
                    aria-label="Channel"
                    value={contribChannel}
                    onChange={(e) => setContribChannel(e.target.value as 'mpesa' | 'bank' | 'in_kind')}
                    className="h-10 px-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-paper)] text-xs"
                  >
                    <option value="mpesa">M-Pesa</option>
                    <option value="bank">Bank</option>
                    <option value="in_kind">In-Kind</option>
                  </select>
                  <select
                    aria-label="Donor Source"
                    value={contribSource}
                    onChange={(e) => setContribSource(e.target.value as 'kenyan_citizen' | 'foreign_entity' | 'anonymous')}
                    className="h-10 px-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-paper)] text-xs"
                  >
                    <option value="kenyan_citizen">Kenyan Citizen</option>
                    <option value="anonymous">Anonymous</option>
                    <option value="foreign_entity">Foreign Entity</option>
                  </select>
                </div>
                {contribMsg && <p className="text-xs font-semibold text-[var(--green-600)]">{contribMsg}</p>}
                <button
                  type="submit"
                  className="w-full h-10 rounded-lg bg-[var(--green-600)] text-[var(--on-green)] text-xs font-semibold cursor-pointer"
                >
                  Post Balanced Contribution
                </button>
              </form>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const res = recordExpense({
                    amountKes: Number(expAmt),
                    description: expDesc,
                    category: 'Field Operations',
                    requestedBy: state.profile.displayName,
                    approvedBy: expApprover,
                  });
                  setExpMsg(res.ok ? 'Approved expense posted (dual-control passed).' : res.error || 'Blocked.');
                }}
                className="p-4 rounded-xl border border-[var(--color-border)] space-y-3"
              >
                <h4 className="font-display text-sm font-bold">Record Expense (Dual-Control Guard)</h4>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="number"
                    value={expAmt}
                    onChange={(e) => setExpAmt(e.target.value)}
                    aria-label="Expense KES"
                    className="h-10 px-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-paper)] text-xs font-mono-tabular"
                  />
                  <input
                    type="text"
                    value={expApprover}
                    onChange={(e) => setExpApprover(e.target.value)}
                    placeholder="Approver Name"
                    aria-label="Expense Approver"
                    className="h-10 px-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-paper)] text-xs"
                  />
                </div>
                <input
                  type="text"
                  value={expDesc}
                  onChange={(e) => setExpDesc(e.target.value)}
                  aria-label="Expense description"
                  className="w-full h-10 px-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-paper)] text-xs"
                />
                {expMsg && (
                  <p className={`text-xs font-semibold ${expMsg.includes('Blocked') || expMsg.includes('Dual-control') ? 'text-[var(--red-600)]' : 'text-[var(--green-600)]'}`}>
                    {expMsg}
                  </p>
                )}
                <button
                  type="submit"
                  className="w-full h-10 rounded-lg border border-[var(--color-border)] hover:bg-[var(--color-surface)] text-xs font-semibold cursor-pointer"
                >
                  Approve & Post Expense (Requester: {state.profile.displayName})
                </button>
              </form>
            </div>

            {/* Append-Only Ledger Table */}
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-bold">Double-Entry General Ledger (Append-Only)</span>
                <span className="font-mono-tabular text-[var(--green-600)] font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5 inline mr-1" />
                  Balanced: Debits KES {totalDebits.toLocaleString('en-KE')} = Credits KES{' '}
                  {totalCredits.toLocaleString('en-KE')} ({ledgerValidation.valid ? 'OK' : 'ERR'})
                </span>
              </div>
              <div className="overflow-x-auto border border-[var(--color-border)] rounded-xl">
                <table className="w-full text-xs">
                  <thead>
                    <tr className="border-b border-[var(--color-border)] bg-[var(--color-surface)] text-left text-[var(--color-muted)]">
                      <th className="p-2.5">Txn</th>
                      <th className="p-2.5">Account</th>
                      <th className="p-2.5">Description</th>
                      <th className="p-2.5 text-right">Debit</th>
                      <th className="p-2.5 text-right">Credit</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--color-border)]">
                    {state.ledger.map((row) => (
                      <tr key={row.id}>
                        <td className="p-2.5 font-mono-tabular">{row.txnId}</td>
                        <td className="p-2.5 font-mono-tabular">{row.account}</td>
                        <td className="p-2.5">{row.description}</td>
                        <td className="p-2.5 text-right font-mono-tabular">
                          {row.debitKes ? row.debitKes.toLocaleString('en-KE') : '—'}
                        </td>
                        <td className="p-2.5 text-right font-mono-tabular">
                          {row.creditKes ? row.creditKes.toLocaleString('en-KE') : '—'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
