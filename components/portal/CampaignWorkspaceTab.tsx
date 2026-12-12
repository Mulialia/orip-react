'use client';

import React, { useState } from 'react';
import {
  AlertTriangle,
  Calendar,
  CheckCircle2,
  MapPin,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { ProgressRing } from '@/components/shared/ProgressRing';
import { useAppState } from '@/components/providers/AppStateProvider';
import { checkMandateGuard, computeDeterministicHash } from '@/lib/ledger-shim';
import type { SeatLevel } from '@/lib/types';

export function CampaignWorkspaceTab() {
  const { state, toggleEventRsvp } = useAppState();
  const [subTab, setSubTab] = useState<'overview' | 'tasks' | 'manifesto' | 'agents'>('overview');

  const [promiseTitle, setPromiseTitle] = useState('');
  const [promiseLevel, setPromiseLevel] = useState<'county' | 'national' | 'constituency'>('national');
  const [promises, setPromises] = useState<
    Array<{
      id: string;
      title: string;
      level: 'county' | 'national' | 'constituency';
      inMandate: boolean;
      note: string;
    }>
  >([
    {
      id: 'p-1',
      title: 'Solar Borehole & Clean Water Kiosks in Nairobi West',
      level: 'county',
      inMandate: true,
      note: 'Aligned with County Government Fourth Schedule Part 2 functions.',
    },
    {
      id: 'p-2',
      title: 'Dual-Carriageway National Highway Overpass',
      level: 'national',
      inMandate: false,
      note: 'Out-of-mandate notice: MCA executes devolved County functions; national matters require intergovernmental coordination.',
    },
  ]);

  const [form34Hash, setForm34Hash] = useState<string | null>(null);
  const [agentStations, setAgentStations] = useState([
    { station: 'Nairobi West Primary School', agent: 'Grace Njeri', checkedIn: true },
    { station: 'Madaraka Estate Grounds', agent: 'Brian Omondi', checkedIn: true },
    { station: 'Strathmore Civic Hall', agent: 'Unassigned Gap', checkedIn: false },
  ]);

  const activeSeat: SeatLevel = state.profile.seatSought || 'mca';

  const handleAddPromise = (e: React.FormEvent) => {
    e.preventDefault();
    if (promiseTitle.trim().length < 5) return;
    const guard = checkMandateGuard(activeSeat, promiseLevel);
    setPromises((prev) => [
      {
        id: `p-${Date.now()}`,
        title: promiseTitle.trim(),
        level: promiseLevel,
        inMandate: guard.inMandate,
        note: guard.note,
      },
      ...prev,
    ]);
    setPromiseTitle('');
  };

  const assignGapAgent = (stationName: string) => {
    setAgentStations((prev) =>
      prev.map((s) =>
        s.station === stationName ? { ...s, agent: 'Mary Wanjiku (Reserve)', checkedIn: true } : s
      )
    );
  };

  return (
    <div className="space-y-6">
      {/* Header Banner Matching Mockup "Campaign Workspace" */}
      <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] overflow-hidden">
        <div className="bg-[#0B0B0B] text-white px-6 py-6 space-y-2">
          <p className="text-xs text-[#7BCB7E] font-semibold">
            DASHBOARD &gt; CAMPAIGN WORKSPACE ({activeSeat.toUpperCase()})
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold">Campaign Workspace</h2>
          <p className="text-sm text-neutral-300">Plan. Organize. Mobilize.</p>
        </div>

        {/* Sub-Tabs Matching Mockup */}
        <div className="px-4 sm:px-6 pt-3 flex flex-wrap items-center gap-1.5 sm:gap-2 border-b border-[var(--color-border)]">
          {[
            { id: 'overview', label: 'Overview' },
            { id: 'tasks', label: 'Tasks & Team' },
            { id: 'manifesto', label: 'Manifesto & Mandate Guard' },
            { id: 'agents', label: 'Agent Commons & Results' },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSubTab(item.id as typeof subTab)}
              className={`min-h-[42px] px-3 sm:px-4 text-xs sm:text-sm font-semibold border-b-2 cursor-pointer ${
                subTab === item.id
                  ? 'border-[var(--green-600)] text-[var(--color-ink)]'
                  : 'border-transparent text-[var(--color-muted)]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {subTab === 'overview' && (
          <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Campaign Progress Ring (72% matching mockup) */}
            <div className="lg:col-span-5 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 space-y-4">
              <h3 className="font-display text-base font-bold">Campaign Progress</h3>
              <div className="flex flex-wrap items-center gap-5">
                <ProgressRing percentage={72} />
                <ul className="space-y-2 text-xs font-medium">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[var(--green-600)]" />
                    Team Formation
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[var(--green-600)]" />
                    Events Scheduled
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[var(--green-600)]" />
                    Community Outreach
                  </li>
                  <li className="flex items-center gap-2 text-[var(--color-muted)]">
                    <CheckCircle2 className="w-4 h-4" />
                    Final Preparations
                  </li>
                </ul>
              </div>
            </div>

            {/* Upcoming Activities Matching Mockup */}
            <div className="lg:col-span-7 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-base font-bold">Upcoming Activities</h3>
                <Calendar className="w-4 h-4 text-[var(--green-600)]" />
              </div>
              <div className="divide-y divide-[var(--color-border)]">
                {state.events.slice(1, 4).map((ev) => {
                  const joined = state.rsvpEventIds.includes(ev.id);
                  return (
                    <div key={ev.id} className="py-3 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="w-11 h-11 rounded-xl bg-[var(--color-paper)] border border-[var(--color-border)] flex flex-col items-center justify-center text-[10px] font-mono-tabular font-bold shrink-0">
                          <span className="text-[var(--red-600)]">DEC</span>
                          <span className="text-sm leading-none">{ev.startsAt.slice(8, 10)}</span>
                        </div>
                        <div>
                          <p className="text-sm font-bold">{ev.title.en}</p>
                          <p className="text-xs text-[var(--color-muted)]">{ev.venue}</p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleEventRsvp(ev.id)}
                        className={`min-h-[38px] px-3.5 rounded-lg text-xs font-semibold cursor-pointer ${
                          joined
                            ? 'bg-[var(--green-50)] text-[var(--green-700)] border border-[var(--green-600)]'
                            : 'bg-[var(--green-600)] text-[var(--on-green)]'
                        }`}
                      >
                        {joined ? 'Joined' : 'Join'}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {subTab === 'tasks' && (
          <div className="p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-bold">Campaign Org Chart & Roles (E3)</h3>
              <Users className="w-5 h-5 text-[var(--green-600)]" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {[
                { role: 'Candidate', name: state.profile.displayName, scope: 'Nairobi West Ward' },
                { role: 'Campaign Manager', name: 'Samuel Mutua', scope: 'Constellation Liaison' },
                { role: 'Finance Officer', name: 'Amina Hassan', scope: 'Dual-Control Ledger' },
                { role: 'Agent Coordinator', name: 'Grace Njeri', scope: 'Polling Stations' },
              ].map((m) => (
                <div key={m.role} className="p-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]">
                  <p className="text-[11px] font-semibold text-[var(--green-600)]">{m.role}</p>
                  <p className="font-display text-sm font-bold mt-1">{m.name}</p>
                  <p className="text-xs text-[var(--color-muted)] mt-0.5">{m.scope}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {subTab === 'manifesto' && (
          <div className="p-6 space-y-5">
            <div>
              <h3 className="font-display text-lg font-bold">
                Manifesto Builder & Mandate Guard (E4)
              </h3>
              <p className="text-xs text-[var(--color-muted)]">
                Automatically checks each campaign promise against your office’s Fourth Schedule constitutional powers.
              </p>
            </div>

            <form onSubmit={handleAddPromise} className="flex flex-wrap gap-2">
              <input
                type="text"
                value={promiseTitle}
                onChange={(e) => setPromiseTitle(e.target.value)}
                placeholder="Add a campaign promise…"
                aria-label="Campaign promise title"
                className="flex-1 min-w-[200px] h-11 px-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-paper)] text-sm"
              />
              <select
                aria-label="Promise government function level"
                value={promiseLevel}
                onChange={(e) => setPromiseLevel(e.target.value as 'county' | 'national' | 'constituency')}
                className="h-11 px-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-paper)] text-xs font-semibold"
              >
                <option value="county">County Function</option>
                <option value="constituency">Constituency Function</option>
                <option value="national">National Function</option>
              </select>
              <button
                type="submit"
                className="h-11 px-5 rounded-xl bg-[var(--green-600)] text-[var(--on-green)] text-xs font-semibold cursor-pointer"
              >
                Check & Add Promise
              </button>
            </form>

            <div className="space-y-3">
              {promises.map((p) => (
                <div
                  key={p.id}
                  className="p-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="uppercase font-mono-tabular text-[var(--color-muted)]">
                      {p.level} function
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 font-semibold ${
                        p.inMandate ? 'text-[var(--green-600)]' : 'text-[var(--red-600)]'
                      }`}
                    >
                      {p.inMandate ? (
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      ) : (
                        <AlertTriangle className="w-3.5 h-3.5" />
                      )}
                      {p.inMandate ? 'Within Mandate' : 'Mandate Guard Flag'}
                    </span>
                  </div>
                  <p className="font-display text-sm font-bold">{p.title}</p>
                  <p className="text-xs text-[var(--color-muted)]">{p.note}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {subTab === 'agents' && (
          <div className="p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="font-display text-lg font-bold">
                  Agent Commons & Results Integrity (E8)
                </h3>
                <p className="text-xs text-[var(--color-muted)]">
                  Polling-station deployment coverage & cryptographic Form 34A/32A hash verification.
                </p>
              </div>
              <MapPin className="w-5 h-5 text-[var(--green-600)]" />
            </div>

            <div className="divide-y divide-[var(--color-border)] border border-[var(--color-border)] rounded-xl">
              {agentStations.map((st) => (
                <div key={st.station} className="p-4 flex flex-wrap items-center justify-between gap-3 text-sm">
                  <div>
                    <p className="font-bold">{st.station}</p>
                    <p className="text-xs text-[var(--color-muted)]">Agent: {st.agent}</p>
                  </div>
                  {st.checkedIn ? (
                    <span className="text-xs font-semibold text-[var(--green-600)] inline-flex items-center gap-1">
                      <ShieldCheck className="w-4 h-4" />
                      Checked In
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => assignGapAgent(st.station)}
                      className="px-3.5 py-1.5 rounded-lg bg-[var(--red-600)] text-[var(--on-red)] text-xs font-semibold cursor-pointer"
                    >
                      Fill Gap Now
                    </button>
                  )}
                </div>
              ))}
            </div>

            <div className="p-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold">Results Form Chain-of-Custody Hash Demo</p>
                <p className="font-mono-tabular text-[11px] text-[var(--color-muted)] mt-0.5">
                  {form34Hash ? `SHA-256: ${form34Hash}` : 'Capture a polling-station tally form to compute device hash.'}
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  setForm34Hash(computeDeterministicHash(`form-nbo-west-${Date.now()}`))
                }
                className="min-h-[40px] px-4 rounded-lg bg-[var(--green-600)] text-[var(--on-green)] text-xs font-semibold cursor-pointer"
              >
                Hash & Verify Tally Form
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
