'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  FileText,
  Flag,
  Landmark,
  MessageSquare,
  Send,
  ThumbsUp,
  Vote,
} from 'lucide-react';
import { useAppState } from '@/components/providers/AppStateProvider';
import { UI_COPY, t } from '@/lib/i18n';
import { COUNTIES, LIBRARY_ITEMS } from '@/lib/kenya-data';
import { UI_IMAGES } from '@/lib/ui-assets';

type IGovTab = 'forums' | 'policies' | 'petitions' | 'feedback' | 'library';

export function IGovView() {
  const {
    state,
    createForumThread,
    replyToThread,
    reportThread,
    votePolicyClause,
    signPetition,
    createPetition,
    submitFeedback,
    upvoteQuestion,
    submitQuestion,
  } = useAppState();
  const lang = state.lang;

  const [tab, setTab] = useState<IGovTab>('forums');

  // Forums state
  const [threadTitle, setThreadTitle] = useState('');
  const [threadBody, setThreadBody] = useState('');
  const [threadScope, setThreadScope] = useState<'ward' | 'county' | 'national'>('ward');
  const [replyText, setReplyText] = useState<Record<string, string>>({});

  // Petitions state
  const [petTitle, setPetTitle] = useState('');
  const [petTarget, setPetTarget] = useState('Nairobi County Assembly');
  const [petRequest, setPetRequest] = useState('');
  const [petError, setPetError] = useState('');

  // Feedback state
  const [fbCategory, setFbCategory] = useState('Water & Sanitation');
  const [fbWard, setFbWard] = useState('Nairobi West');
  const [fbBody, setFbBody] = useState('');
  const [fbCaseCreated, setFbCaseCreated] = useState('');

  // Library & Q&A state
  const [libSearch, setLibSearch] = useState('');
  const [qaInput, setQaInput] = useState('');

  const handleNewThread = (e: React.FormEvent) => {
    e.preventDefault();
    if (!threadTitle.trim() || !threadBody.trim()) return;
    createForumThread({
      spaceName:
        threadScope === 'ward'
          ? 'Nairobi West Ward Space'
          : threadScope === 'county'
            ? 'Nairobi County Forum'
            : 'National Policy Space',
      spaceScope: threadScope,
      title: threadTitle,
      body: threadBody,
    });
    setThreadTitle('');
    setThreadBody('');
  };

  const handleCreatePetition = (e: React.FormEvent) => {
    e.preventDefault();
    if (petTitle.trim().length < 6 || petRequest.trim().length < 10) return;
    createPetition({
      title: petTitle,
      request: petRequest,
      target: petTarget,
      countyName: 'Nairobi',
      threshold: 1000,
    });
    setPetTitle('');
    setPetRequest('');
  };

  const handleFeedbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (fbBody.trim().length < 8) return;
    const caseNo = submitFeedback({ category: fbCategory, wardName: fbWard, body: fbBody });
    setFbCaseCreated(caseNo);
    setFbBody('');
  };

  const filteredLibrary = LIBRARY_ITEMS.filter((item) => {
    if (!libSearch.trim()) return true;
    const q = libSearch.toLowerCase();
    return (
      item.title.en.toLowerCase().includes(q) ||
      item.title.sw.toLowerCase().includes(q) ||
      item.tags.some((tg) => tg.toLowerCase().includes(q))
    );
  });

  const navItems: Array<{ id: IGovTab; label: string; icon: React.ComponentType<{ className?: string }> }> = [
    { id: 'forums', label: 'Civic Spaces & Forums', icon: MessageSquare },
    { id: 'policies', label: 'Policy Discussions', icon: Vote },
    { id: 'petitions', label: 'Petitions', icon: FileText },
    { id: 'feedback', label: 'Citizen Feedback', icon: Send },
    { id: 'library', label: 'Public Library & Q&A', icon: BookOpen },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* Independent Platform Notice (Spec §6.4) */}
      <div
        role="note"
        className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 flex items-center gap-3 text-xs sm:text-sm"
      >
        <AlertCircle className="w-4 h-4 text-[var(--green-600)] shrink-0" />
        <p className="font-medium text-[var(--color-ink)]">{t(UI_COPY.disclaimers.igov, lang)}</p>
      </div>

      {/* Layout Matching Mockup Green Sidebar + Visual Banner */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <aside className="lg:col-span-3 rounded-2xl bg-[#004D00] text-white overflow-hidden">
          <div className="p-5 border-b border-white/15 space-y-1">
            <p className="text-[11px] font-semibold text-[#7BCB7E]">I-GOVERNMENT · CITIZEN ENGINE</p>
            <h1 className="font-display text-2xl font-bold">i-Government</h1>
            <p className="text-xs text-neutral-200">
              Engage. Participate. Help Shape Our Nation.
            </p>
          </div>
          <nav aria-label="i-Government sections" className="p-2 grid grid-cols-2 sm:grid-cols-3 lg:flex lg:flex-col gap-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  className={`min-h-[44px] px-3 py-2.5 rounded-xl text-left text-xs sm:text-sm font-semibold flex items-center gap-2 leading-tight lg:whitespace-nowrap transition-colors cursor-pointer ${
                    active ? 'bg-white text-[#004D00]' : 'text-neutral-100 hover:bg-white/10'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </aside>

        <div className="lg:col-span-9 space-y-6">
          {/* Have Your Say Hero Card (matches mockup) */}
          <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] overflow-hidden grid grid-cols-1 md:grid-cols-12">
            <div className="md:col-span-5 relative min-h-[180px] bg-[var(--color-surface)]">
              {!state.dataSaver && (
                <Image
                  src={UI_IMAGES.skyline}
                  alt="Nairobi civic skyline"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 40vw"
                  referrerPolicy="no-referrer"
                  className="object-cover"
                />
              )}
            </div>
            <div className="md:col-span-7 p-6 flex flex-col justify-center space-y-2">
              <p className="text-xs font-semibold text-[var(--green-600)]">
                ACTIVE WARD: NAIROBI WEST · VERIFIED CITIZEN (L2)
              </p>
              <h2 className="font-display text-2xl font-bold">Have Your Say</h2>
              <p className="text-sm text-[var(--color-muted)]">
                Join discussions, vote clause-by-clause on county budgets, sign verified petitions, and track citizen service cases.
              </p>
            </div>
          </div>

          {/* Tab 1: Civic Spaces & Forums */}
          {tab === 'forums' && (
            <section className="space-y-5">
              <form
                onSubmit={handleNewThread}
                className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-5 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-base font-bold">Start a Civic Discussion</h3>
                  <select
                    aria-label="Civic space scope"
                    value={threadScope}
                    onChange={(e) => setThreadScope(e.target.value as 'ward' | 'county' | 'national')}
                    className="h-9 px-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-paper)] text-xs font-semibold"
                  >
                    <option value="ward">Nairobi West Ward</option>
                    <option value="county">Nairobi County</option>
                    <option value="national">National Theme</option>
                  </select>
                </div>
                <input
                  type="text"
                  value={threadTitle}
                  onChange={(e) => setThreadTitle(e.target.value)}
                  placeholder="Discussion topic title…"
                  aria-label="Discussion topic title"
                  className="w-full h-11 px-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-paper)] text-sm"
                />
                <textarea
                  rows={2}
                  value={threadBody}
                  onChange={(e) => setThreadBody(e.target.value)}
                  placeholder="Share constructive details or questions for your ward or county…"
                  aria-label="Discussion body"
                  className="w-full p-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-paper)] text-sm"
                />
                <button
                  type="submit"
                  className="min-h-[42px] px-5 rounded-xl bg-[var(--green-600)] hover:bg-[var(--green-700)] text-[var(--on-green)] text-xs font-semibold cursor-pointer"
                >
                  Post to Civic Space
                </button>
              </form>

              <div className="space-y-4">
                {state.threads.map((th) => (
                  <article
                    key={th.id}
                    className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-5 space-y-3"
                  >
                    {th.hiddenByModeration ? (
                      <p className="text-xs text-[var(--red-600)] font-semibold">
                        Thread hidden pending moderator review (5+ citizen flags).
                      </p>
                    ) : (
                      <>
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--color-muted)]">
                          <span>
                            {th.spaceName} · Posted by <strong className="text-[var(--color-ink)]">{th.authorName}</strong>
                            {th.authorVerifiedLeader && ' (Verified Leader)'}
                          </span>
                          <span className="font-mono-tabular">{th.createdAt}</span>
                        </div>
                        <h3 className="font-display text-lg font-bold">{th.title}</h3>
                        <p className="text-sm text-[var(--color-muted)] leading-relaxed">{th.body}</p>

                        {th.replies.length > 0 && (
                          <div className="space-y-2 pt-2 border-t border-[var(--color-border)]">
                            {th.replies.map((rep) => (
                              <div key={rep.id} className="p-3 rounded-xl bg-[var(--color-surface)] text-xs space-y-1">
                                <div className="flex items-center justify-between">
                                  <span className="font-bold">
                                    {rep.authorName}
                                    {rep.isOfficialResponse && (
                                      <span className="ml-2 text-[var(--green-600)]">Official Response</span>
                                    )}
                                  </span>
                                  <span className="font-mono-tabular text-[var(--color-muted)]">{rep.createdAt}</span>
                                </div>
                                <p className="text-[var(--color-muted)]">{rep.body}</p>
                              </div>
                            ))}
                          </div>
                        )}

                        <div className="flex flex-wrap items-center gap-2 pt-2">
                          <input
                            type="text"
                            value={replyText[th.id] || ''}
                            onChange={(e) => setReplyText((prev) => ({ ...prev, [th.id]: e.target.value }))}
                            placeholder="Write a reply…"
                            aria-label={`Reply to ${th.title}`}
                            className="flex-1 min-w-[180px] h-10 px-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-paper)] text-xs"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              replyToThread(th.id, replyText[th.id] || '');
                              setReplyText((prev) => ({ ...prev, [th.id]: '' }));
                            }}
                            className="h-10 px-4 rounded-lg bg-[var(--green-600)] text-[var(--on-green)] text-xs font-semibold cursor-pointer"
                          >
                            Reply
                          </button>
                          <button
                            type="button"
                            onClick={() => reportThread(th.id)}
                            aria-label={`Flag thread ${th.title}`}
                            className="h-10 px-3 rounded-lg border border-[var(--color-border)] text-xs text-[var(--color-muted)] hover:text-[var(--red-600)] inline-flex items-center gap-1 cursor-pointer"
                          >
                            <Flag className="w-3.5 h-3.5" />
                            <span>Flag ({th.reportCount})</span>
                          </button>
                        </div>
                      </>
                    )}
                  </article>
                ))}
              </div>
            </section>
          )}

          {/* Tab 2: Clause-by-Clause Policy Discussions */}
          {tab === 'policies' && (
            <section className="space-y-5">
              {state.policies.map((pol) => (
                <div
                  key={pol.id}
                  className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-6 space-y-5"
                >
                  <div className="space-y-2">
                    <p className="text-xs font-semibold text-[var(--green-600)]">
                      {pol.jurisdiction} · Closes {pol.closesAt}
                    </p>
                    <h3 className="font-display text-2xl font-bold">{t(pol.title, lang)}</h3>
                    <div className="p-3.5 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] text-xs space-y-1">
                      <p className="font-semibold text-[var(--color-ink)]">
                        AI Plain-Language Summary (Human-reviewed by {pol.aiSummaryReviewedBy})
                      </p>
                      <p className="text-[var(--color-muted)]">{t(pol.aiSummary, lang)}</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    {pol.clauses.map((cl) => {
                      const total = cl.supportCount + cl.opposeCount + cl.amendCount;
                      const supPct = total ? Math.round((cl.supportCount / total) * 100) : 0;
                      const oppPct = total ? Math.round((cl.opposeCount / total) * 100) : 0;
                      const amdPct = Math.max(0, 100 - supPct - oppPct);
                      return (
                        <div
                          key={cl.id}
                          className="p-5 rounded-xl border border-[var(--color-border)] space-y-3"
                        >
                          <div className="flex items-center justify-between text-xs text-[var(--color-muted)]">
                            <span className="font-mono-tabular font-bold text-[var(--color-ink)]">
                              {cl.clauseNumber}
                            </span>
                            <span className="tabular-nums">{total} citizen stances</span>
                          </div>
                          <h4 className="font-display text-base font-bold">{t(cl.title, lang)}</h4>
                          <p className="text-sm text-[var(--color-muted)]">{t(cl.text, lang)}</p>

                          {/* Stance distribution bar */}
                          <div className="h-2.5 w-full rounded-full overflow-hidden flex bg-[var(--color-surface)]">
                            <div style={{ width: `${supPct}%` }} className="bg-[var(--green-600)]" />
                            <div style={{ width: `${amdPct}%` }} className="bg-neutral-400" />
                            <div style={{ width: `${oppPct}%` }} className="bg-[var(--red-600)]" />
                          </div>

                          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                            <div className="flex items-center gap-2">
                              {(['support', 'oppose', 'amend'] as const).map((stance) => (
                                <button
                                  key={stance}
                                  type="button"
                                  onClick={() => votePolicyClause(pol.id, cl.id, stance)}
                                  className={`min-h-[40px] px-3.5 rounded-lg text-xs font-semibold capitalize border transition-colors cursor-pointer ${
                                    cl.userStance === stance
                                      ? stance === 'oppose'
                                        ? 'bg-[var(--red-600)] text-[var(--on-red)] border-[var(--red-600)]'
                                        : 'bg-[var(--green-600)] text-[var(--on-green)] border-[var(--green-600)]'
                                      : 'border-[var(--color-border)] hover:bg-[var(--color-surface)]'
                                  }`}
                                >
                                  {stance}
                                </button>
                              ))}
                            </div>
                            <div className="text-xs font-mono-tabular text-[var(--color-muted)]">
                              Support {cl.supportCount} · Amend {cl.amendCount} · Oppose {cl.opposeCount}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </section>
          )}

          {/* Tab 3: Petitions */}
          {tab === 'petitions' && (
            <section className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
              <div className="xl:col-span-7 space-y-4">
                {petError && (
                  <p role="alert" className="text-xs font-semibold text-[var(--red-600)]">
                    {petError}
                  </p>
                )}
                {state.petitions.map((pet) => {
                  const pct = Math.min(100, Math.round((pet.signatureCount / pet.threshold) * 100));
                  return (
                    <article
                      key={pet.id}
                      className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-5 space-y-3"
                    >
                      <div className="flex items-center justify-between text-xs text-[var(--color-muted)]">
                        <span>Target: {pet.target}</span>
                        <span className="font-mono-tabular">Deadline {pet.deadline}</span>
                      </div>
                      <h3 className="font-display text-lg font-bold">{pet.title}</h3>
                      <p className="text-sm text-[var(--color-muted)]">{pet.request}</p>

                      <div className="space-y-1.5">
                        <div className="flex justify-between text-xs font-mono-tabular">
                          <span className="font-semibold text-[var(--green-600)]">
                            {pet.signatureCount.toLocaleString('en-KE')} signatures
                          </span>
                          <span className="text-[var(--color-muted)]">
                            Goal: {pet.threshold.toLocaleString('en-KE')} ({pct}%)
                          </span>
                        </div>
                        <div className="h-2.5 rounded-full bg-[var(--color-surface)] overflow-hidden">
                          <div
                            className="h-full bg-[var(--green-600)] rounded-full transition-all"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          setPetError('');
                          const res = signPetition(pet.id);
                          if (!res.ok && res.error) setPetError(res.error);
                        }}
                        className={`min-h-[44px] px-5 rounded-xl text-xs font-semibold inline-flex items-center gap-2 cursor-pointer ${
                          pet.signedByUser
                            ? 'bg-[var(--green-50)] text-[var(--green-700)] border border-[var(--green-600)]'
                            : 'bg-[var(--green-600)] hover:bg-[var(--green-700)] text-[var(--on-green)]'
                        }`}
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        <span>{pet.signedByUser ? 'Signed by You' : 'Sign Petition'}</span>
                      </button>
                    </article>
                  );
                })}
              </div>

              <form
                onSubmit={handleCreatePetition}
                className="xl:col-span-5 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-5 space-y-3"
              >
                <h3 className="font-display text-lg font-bold">Start a Public Petition</h3>
                <input
                  type="text"
                  required
                  value={petTitle}
                  onChange={(e) => setPetTitle(e.target.value)}
                  placeholder="Petition title…"
                  aria-label="Petition title"
                  className="w-full h-11 px-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-paper)] text-sm"
                />
                <input
                  type="text"
                  required
                  value={petTarget}
                  onChange={(e) => setPetTarget(e.target.value)}
                  placeholder="Target institution or leader"
                  aria-label="Petition target"
                  className="w-full h-11 px-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-paper)] text-sm"
                />
                <textarea
                  rows={3}
                  required
                  value={petRequest}
                  onChange={(e) => setPetRequest(e.target.value)}
                  placeholder="Specific civic action requested…"
                  aria-label="Petition request"
                  className="w-full p-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-paper)] text-sm"
                />
                <button
                  type="submit"
                  className="w-full min-h-[44px] rounded-xl bg-[var(--green-600)] text-[var(--on-green)] text-sm font-semibold cursor-pointer"
                >
                  Launch Petition
                </button>
              </form>
            </section>
          )}

          {/* Tab 4: Citizen Feedback Cases */}
          {tab === 'feedback' && (
            <section className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
              <form
                onSubmit={handleFeedbackSubmit}
                className="xl:col-span-5 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-5 space-y-3"
              >
                <h3 className="font-display text-lg font-bold">Send Citizen Feedback</h3>
                <p className="text-xs text-[var(--color-muted)]">
                  Issues a unique trackable Case Number with SLA escalation timers.
                </p>
                <select
                  aria-label="Feedback category"
                  value={fbCategory}
                  onChange={(e) => setFbCategory(e.target.value)}
                  className="w-full h-11 px-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-paper)] text-sm"
                >
                  <option>Water & Sanitation</option>
                  <option>Street Lighting</option>
                  <option>County Health Clinic</option>
                  <option>Ward Roads & Drainage</option>
                </select>
                <select
                  aria-label="Feedback ward"
                  value={fbWard}
                  onChange={(e) => setFbWard(e.target.value)}
                  className="w-full h-11 px-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-paper)] text-sm"
                >
                  {COUNTIES.slice(0, 4).map((c) => (
                    <option key={c.id} value={`${c.name} Central`}>{c.name} Central</option>
                  ))}
                  <option value="Nairobi West">Nairobi West</option>
                  <option value="South C">South C</option>
                </select>
                <textarea
                  rows={3}
                  required
                  value={fbBody}
                  onChange={(e) => setFbBody(e.target.value)}
                  placeholder="Describe the local issue and landmark…"
                  aria-label="Feedback details"
                  className="w-full p-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-paper)] text-sm"
                />
                {fbCaseCreated && (
                  <p className="text-xs font-semibold text-[var(--green-600)]">
                    Case issued: {fbCaseCreated}
                  </p>
                )}
                <button
                  type="submit"
                  className="w-full min-h-[44px] rounded-xl bg-[var(--green-600)] text-[var(--on-green)] text-sm font-semibold cursor-pointer"
                >
                  Submit & Generate Case No.
                </button>
              </form>

              <div className="xl:col-span-7 space-y-3">
                {state.feedbackCases.map((fc) => (
                  <div
                    key={fc.caseNo}
                    className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-5 space-y-2"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-mono-tabular font-bold text-[var(--green-600)]">
                        {fc.caseNo}
                      </span>
                      <span className="font-mono-tabular uppercase text-[var(--color-muted)]">
                        {fc.status.replace('_', ' ')} · SLA {fc.slaDueAt}
                      </span>
                    </div>
                    <p className="text-sm font-semibold">
                      {fc.category} — {fc.wardName}
                    </p>
                    <p className="text-sm text-[var(--color-muted)]">{fc.body}</p>
                    {fc.officialResponse && (
                      <p className="text-xs p-2.5 rounded-lg bg-[var(--color-surface)] text-[var(--color-ink)]">
                        <strong>Response:</strong> {fc.officialResponse}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Tab 5: Public Information Library & Ranked Leader Q&A */}
          {tab === 'library' && (
            <section className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
              <div className="xl:col-span-6 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-5 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-lg font-bold">Public Information Library</h3>
                  <Landmark className="w-4 h-4 text-[var(--green-600)]" />
                </div>
                <input
                  type="search"
                  value={libSearch}
                  onChange={(e) => setLibSearch(e.target.value)}
                  placeholder="Search budgets, Constitution, audits…"
                  aria-label="Search public information library"
                  className="w-full h-11 px-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-paper)] text-sm"
                />
                <div className="divide-y divide-[var(--color-border)]">
                  {filteredLibrary.map((doc) => (
                    <div key={doc.id} className="py-3.5 space-y-1">
                      <div className="flex items-center justify-between text-xs text-[var(--color-muted)]">
                        <span className="uppercase font-semibold">{doc.kind} · {doc.jurisdiction}</span>
                        <span className="font-mono-tabular">Retrieved {doc.retrievedAt}</span>
                      </div>
                      <h4 className="font-display text-sm font-bold">{t(doc.title, lang)}</h4>
                      <p className="text-xs text-[var(--color-muted)]">{t(doc.summary, lang)}</p>
                      <p className="text-[11px] text-[var(--green-600)]">Source: {doc.sourceLabel}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="xl:col-span-6 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-5 space-y-4">
                <h3 className="font-display text-lg font-bold">Ranked Leader Q&A (72h SLA)</h3>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (qaInput.trim().length < 8) return;
                    submitQuestion('Hon. James Mwangi', 'Nairobi West', qaInput);
                    setQaInput('');
                  }}
                  className="flex gap-2"
                >
                  <input
                    type="text"
                    value={qaInput}
                    onChange={(e) => setQaInput(e.target.value)}
                    placeholder="Ask Hon. James Mwangi on the record…"
                    aria-label="Ask a leader question"
                    className="flex-1 h-11 px-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-paper)] text-sm"
                  />
                  <button
                    type="submit"
                    className="h-11 px-4 rounded-xl bg-[var(--green-600)] text-[var(--on-green)] text-xs font-semibold cursor-pointer"
                  >
                    Ask
                  </button>
                </form>

                <div className="divide-y divide-[var(--color-border)]">
                  {[...state.qaQuestions]
                    .sort((a, b) => b.upvotes - a.upvotes)
                    .map((qa) => (
                      <div key={qa.id} className="py-3.5 space-y-2">
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <p className="text-xs text-[var(--color-muted)]">
                              To <strong>{qa.leaderName}</strong> · {qa.wardName} · by {qa.authorName}
                            </p>
                            <p className="text-sm font-semibold mt-0.5">{qa.question}</p>
                          </div>
                          <button
                            type="button"
                            onClick={() => upvoteQuestion(qa.id)}
                            aria-label={`Upvote question: ${qa.question}`}
                            className={`min-h-[40px] px-3 rounded-lg border text-xs font-mono-tabular font-semibold inline-flex items-center gap-1.5 shrink-0 cursor-pointer ${
                              qa.upvotedByUser
                                ? 'bg-[var(--green-600)] text-[var(--on-green)] border-[var(--green-600)]'
                                : 'border-[var(--color-border)]'
                            }`}
                          >
                            <ThumbsUp className="w-3.5 h-3.5" />
                            {qa.upvotes}
                          </button>
                        </div>
                        {qa.answer ? (
                          <div className="p-3 rounded-xl bg-[var(--color-surface)] text-xs text-[var(--color-muted)]">
                            <span className="font-bold text-[var(--green-600)]">
                              On-the-Record Answer ({qa.answeredAt}):{' '}
                            </span>
                            {qa.answer}
                          </div>
                        ) : (
                          <p className="text-[11px] font-semibold text-[var(--red-600)]">
                            Awaiting leader response (72-hour commitment)
                          </p>
                        )}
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
