'use client';

import React, { useState } from 'react';
import { CheckCircle2, Handshake, PackageCheck, ShieldAlert, Store } from 'lucide-react';
import { useAppState } from '@/components/providers/AppStateProvider';
import type { SeatLevel } from '@/lib/types';

export function ConstellationsTab() {
  const { state, joinConstellation, allocateSharedResource, fulfillNeed } = useAppState();
  const [subTab, setSubTab] = useState<'constellations' | 'needs' | 'marketplace'>('constellations');

  const [newName, setNewName] = useState('Asha Mohamed');
  const [newSeat, setNewSeat] = useState<SeatLevel>('mca');
  const [newArea, setNewArea] = useState('South C');
  const [joinMsg, setJoinMsg] = useState<{ ok: boolean; msg: string } | null>(null);

  const constellation = state.constellations[0];

  const handleJoinConstellation = (e: React.FormEvent) => {
    e.preventDefault();
    const res = joinConstellation(constellation.id, newName, newSeat, newArea);
    if (!res.ok) {
      setJoinMsg({ ok: false, msg: res.error || 'Blocked by Constellation guard.' });
    } else {
      setJoinMsg({ ok: true, msg: `${newName} joined ${constellation.name} (${newArea}).` });
    }
  };

  return (
    <div className="space-y-6">
      {/* Tabs Matching Mockup "Constellations | Needs Board | Marketplace" */}
      <div className="flex flex-wrap items-center gap-2 border-b border-[var(--color-border)] pb-3">
        {[
          { id: 'constellations', label: 'Constellations (G1–G3)' },
          { id: 'needs', label: 'Needs Board (F2)' },
          { id: 'marketplace', label: 'Marketplace & Solidarity Fund' },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setSubTab(item.id as typeof subTab)}
            className={`min-h-[42px] px-4 rounded-xl text-xs sm:text-sm font-semibold cursor-pointer transition-colors ${
              subTab === item.id
                ? 'bg-[var(--green-600)] text-[var(--on-green)]'
                : 'border border-[var(--color-border)] bg-[var(--color-surface-elevated)]'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {subTab === 'constellations' && (
        <div className="space-y-6">
          {/* Dark Hero + Radial Hub Matching Mockup "Constellations" */}
          <div className="rounded-2xl bg-[#0B0B0B] text-white border border-neutral-800 p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-3">
              <p className="text-xs font-semibold text-[#7BCB7E]">
                VERTICAL ALLIANCE · {constellation.countyName.toUpperCase()}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold">{constellation.name}</h2>
              <p className="text-sm text-neutral-300 leading-relaxed">
                Connect an MP aspirant with MCA aspirants across wards to pool polling-station agents, legal retainers, and sound equipment while keeping separate ledgers.
              </p>
              <div className="pt-2 space-y-1.5 text-xs text-neutral-300">
                <p className="flex items-center gap-1.5 text-[#7BCB7E] font-semibold">
                  <CheckCircle2 className="w-4 h-4" />
                  Charter Signed · Same-Seat Conflict Guard Active
                </p>
              </div>
            </div>

            {/* Clean Radial Node Hub SVG */}
            <div className="lg:col-span-6 flex flex-col items-center">
              <svg viewBox="0 0 360 240" className="w-full max-w-sm" role="img" aria-label="Constellation network diagram">
                {constellation.members.slice(1).map((m, idx) => {
                  const positions = [
                    { x: 65, y: 55 },
                    { x: 295, y: 55 },
                    { x: 65, y: 185 },
                    { x: 295, y: 185 },
                  ];
                  const pos = positions[idx % positions.length];
                  return (
                    <g key={m.campaignId}>
                      <line
                        x1={180}
                        y1={120}
                        x2={pos.x}
                        y2={pos.y}
                        stroke="#4CAF50"
                        strokeWidth={1.8}
                        strokeDasharray="4 3"
                      />
                      <circle cx={pos.x} cy={pos.y} r={24} fill="#141414" stroke="#4CAF50" strokeWidth={2} />
                      <text x={pos.x} y={pos.y - 2} textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="700">
                        {m.seat.toUpperCase()}
                      </text>
                      <text x={pos.x} y={pos.y + 10} textAnchor="middle" fill="#A8A8A8" fontSize="8">
                        {m.area}
                      </text>
                    </g>
                  );
                })}
                <circle cx={180} cy={120} r={34} fill="#006600" stroke="#FFFFFF" strokeWidth={2.5} />
                <text x={180} y={116} textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="700">
                  {constellation.members[0]?.candidateName.split(' ')[0]}
                </text>
                <text x={180} y={130} textAnchor="middle" fill="#E8F3E8" fontSize="8">
                  MP Convener
                </text>
              </svg>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Same-Seat Conflict Guard Tester */}
            <form
              onSubmit={handleJoinConstellation}
              className="lg:col-span-5 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-5 space-y-3"
            >
              <h3 className="font-display text-base font-bold">Add Campaign to Constellation</h3>
              <p className="text-xs text-[var(--color-muted)]">
                Database guard blocks two campaigns contesting the exact same seat & area (e.g. try adding another MCA in South C vs Karen).
              </p>
              <input
                type="text"
                required
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                aria-label="Candidate Name"
                className="w-full h-10 px-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-paper)] text-sm"
              />
              <div className="grid grid-cols-2 gap-2">
                <select
                  aria-label="Candidate Seat"
                  value={newSeat}
                  onChange={(e) => setNewSeat(e.target.value as SeatLevel)}
                  className="h-10 px-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-paper)] text-xs"
                >
                  <option value="mca">MCA</option>
                  <option value="mp">MP</option>
                  <option value="woman_rep">Woman Rep</option>
                </select>
                <input
                  type="text"
                  required
                  value={newArea}
                  onChange={(e) => setNewArea(e.target.value)}
                  aria-label="Electoral Ward or Constituency"
                  placeholder="Ward (e.g. Karen)"
                  className="h-10 px-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-paper)] text-xs"
                />
              </div>
              {joinMsg && (
                <p className={`text-xs font-semibold flex items-start gap-1.5 ${joinMsg.ok ? 'text-[var(--green-600)]' : 'text-[var(--red-600)]'}`}>
                  {!joinMsg.ok && <ShieldAlert className="w-4 h-4 shrink-0" />}
                  <span>{joinMsg.msg}</span>
                </p>
              )}
              <button
                type="submit"
                className="w-full min-h-[42px] rounded-xl bg-[var(--green-600)] text-[var(--on-green)] text-xs font-semibold cursor-pointer"
              >
                Invite Campaign to Alliance
              </button>
            </form>

            {/* The Commons Shared Resource Pool + Fair-Value Guard */}
            <div className="lg:col-span-7 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-5 space-y-4">
              <div>
                <h3 className="font-display text-base font-bold">The Commons — Shared Resource Pool</h3>
                <p className="text-xs text-[var(--color-muted)]">
                  Allocating a resource records an in-kind fair-value entry automatically on the Transparency Ledger.
                </p>
              </div>
              <div className="divide-y divide-[var(--color-border)]">
                {constellation.sharedResources.map((res) => (
                  <div key={res.id} className="py-3 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-bold">{res.description}</p>
                      <p className="text-xs text-[var(--color-muted)]">
                        Owner: {res.ownerCampaign} · Fair Value: KES {res.fairValueKes.toLocaleString('en-KE')}
                      </p>
                    </div>
                    {res.status === 'allocated' ? (
                      <span className="text-xs font-semibold text-[var(--green-600)]">
                        Booked by {res.bookedBy}
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() =>
                          allocateSharedResource(constellation.id, res.id, state.profile.displayName)
                        }
                        className="min-h-[38px] px-3.5 rounded-lg bg-[var(--green-600)] text-[var(--on-green)] text-xs font-semibold cursor-pointer"
                      >
                        Book & Record Fair Value
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {subTab === 'needs' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {state.needs.map((need) => (
            <div
              key={need.id}
              className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-1.5">
                <p className="text-xs font-mono-tabular font-semibold uppercase text-[var(--green-600)]">
                  {need.kind.replace('_', ' ')} · Needed {need.neededBy}
                </p>
                <h3 className="font-display text-base font-bold">{need.title}</h3>
                <p className="text-xs text-[var(--color-muted)]">
                  {need.campaignName} · {need.wardName} · {need.quantity}
                </p>
              </div>

              <button
                type="button"
                onClick={() => fulfillNeed(need.id)}
                className={`min-h-[42px] w-full rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer ${
                  need.status === 'open'
                    ? 'bg-[var(--green-600)] text-[var(--on-green)]'
                    : 'bg-[var(--green-50)] text-[var(--green-700)] border border-[var(--green-600)]'
                }`}
              >
                <Handshake className="w-4 h-4" />
                {need.status === 'open'
                  ? 'I Can Help'
                  : need.status === 'pledged'
                    ? 'Confirm Mutual Fulfilment'
                    : 'Fulfilled & Logged'}
              </button>
            </div>
          ))}
        </div>
      )}

      {subTab === 'marketplace' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-5 space-y-3">
            <div className="flex items-center gap-2">
              <Store className="w-5 h-5 text-[var(--green-600)]" />
              <h3 className="font-display text-lg font-bold">Procurement Pool (I5)</h3>
            </div>
            <p className="text-xs text-[var(--color-muted)]">
              KYC-verified Kenyan vendors offering benchmarked pricing for pooled Constellation orders.
            </p>
            <div className="divide-y divide-[var(--color-border)] text-xs">
              {[
                { name: 'Nairobi Civic Print & Braille Press', item: '5,000 Bilingual Manifestos (Pooled Rate)', price: 'KES 48,000' },
                { name: 'Rift Solar Audio Ltd', item: 'Portable Solar PA + Microphone Kit', price: 'KES 18,500' },
              ].map((v) => (
                <div key={v.name} className="py-3 flex items-center justify-between gap-2">
                  <div>
                    <p className="font-bold text-sm">{v.name}</p>
                    <p className="text-[var(--color-muted)]">{v.item}</p>
                  </div>
                  <span className="font-mono-tabular font-bold text-[var(--green-600)]">{v.price}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-5 space-y-3">
            <div className="flex items-center gap-2">
              <PackageCheck className="w-5 h-5 text-[var(--green-600)]" />
              <h3 className="font-display text-lg font-bold">Independents Solidarity Fund (I1)</h3>
            </div>
            <p className="text-xs text-[var(--color-muted)]">
              Pooled citizen-backed fund supporting qualified, under-resourced Women, Youth, PWD, and Ward MCA aspirants.
            </p>
            <div className="p-4 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] space-y-2 text-xs">
              <div className="flex justify-between">
                <span>Active Round Pool (Round 1 — Feb 2027)</span>
                <span className="font-mono-tabular font-bold text-[var(--green-600)]">KES 4,250,000</span>
              </div>
              <div className="flex justify-between text-[var(--color-muted)]">
                <span>Priority Slots: Women, Youth & PWDs</span>
                <span>60% Earmarked</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
