'use client';

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import type {
  ChallengeReport,
  CharterSignatory,
  CivicEvent,
  ClearanceItem,
  ComplianceTask,
  Constellation,
  FeedbackCase,
  ForumThread,
  HakiAction,
  HakiPointEntry,
  Language,
  LedgerEntry,
  MemberProfile,
  NeedsItem,
  PetitionItem,
  PolicyDocument,
  ProjectWatchItem,
  QAQuestion,
  RuleRecord,
  SeatLevel,
  SignatureCapture,
  ThemePreference,
  VerificationQueueItem,
} from '@/lib/types';
import {
  INITIAL_BUDGET_OPTIONS,
  INITIAL_CHALLENGES,
  INITIAL_CLEARANCES,
  INITIAL_CONSTELLATIONS,
  INITIAL_EVENTS,
  INITIAL_FEEDBACK,
  INITIAL_HAKI_LEDGER,
  INITIAL_LEDGER,
  INITIAL_NEEDS,
  INITIAL_PETITIONS,
  INITIAL_POLICIES,
  INITIAL_PROJECTS,
  INITIAL_QA,
  INITIAL_SIGNATORIES,
  INITIAL_SIGNATURES,
  INITIAL_THREADS,
  INITIAL_VERIFICATIONS,
} from '@/lib/kenya-data';
import { PUBLISHED_RULES, generateComplianceRoadmap } from '@/lib/rules-engine';
import { computeDeterministicHash, validateSignatureCapture } from '@/lib/charter';
import {
  canApproveExpense,
  canJoinConstellation,
  checkDonorEligibility,
  isValidHakiPointAction,
  validateLedgerTransaction,
} from '@/lib/ledger';
import { TEMP_ADMIN_CREDENTIALS, verifyAdminCredentials } from '@/lib/admin';

const STORAGE_KEY = 'independents_kenya_state_v1';
const THEME_STORAGE_KEY = 'independents_theme';

export interface PersistedAppState {
  lang: Language;
  dataSaver: boolean;
  offlineSimulated: boolean;
  minimalView: boolean;
  adminAuthenticated: boolean;
  profile: MemberProfile;
  signatories: CharterSignatory[];
  rules: RuleRecord[];
  verifications: VerificationQueueItem[];
  challenges: ChallengeReport[];
  threads: ForumThread[];
  policies: PolicyDocument[];
  petitions: PetitionItem[];
  feedbackCases: FeedbackCase[];
  qaQuestions: QAQuestion[];
  events: CivicEvent[];
  rsvpEventIds: string[];
  followedSlugs: string[];
  pledgedSlugs: Array<{ slug: string; shareIdentity: boolean }>;
  roadmapTasks: ComplianceTask[];
  clearances: ClearanceItem[];
  signatures: SignatureCapture[];
  ledger: LedgerEntry[];
  financeAccountLodged: { bankName: string; accountMasked: string; lodgedOn: string } | null;
  constellations: Constellation[];
  needs: NeedsItem[];
  projects: ProjectWatchItem[];
  budgetVotes: { optionId: string } | null;
  hakiLedger: HakiPointEntry[];
  auditLog: Array<{ id: string; actor: string; action: string; timestamp: string }>;
}

function createInitialState(): PersistedAppState {
  return {
    lang: 'en',
    dataSaver: false,
    offlineSimulated: false,
    minimalView: false,
    adminAuthenticated: false,
    profile: {
      id: 'user-mary',
      displayName: 'Mary Wanjiku',
      fullName: 'Mary Wanjiku Kamau',
      phone: '+254712345678',
      preferredLang: 'en',
      category: 'aspirant',
      identityLevel: 'L3',
      countyId: 47,
      constituencyId: 4701,
      wardId: 47011,
      seatSought: 'mca',
      partyLeftOn: '2026-08-15',
      consents: {
        dataProcessing: true,
        communications: true,
        publicListing: false,
        sharePledgesWithCampaign: false,
      },
      charterSignedHash: INITIAL_SIGNATORIES[4].signatureHash,
      hakiPoints: 125,
    },
    signatories: INITIAL_SIGNATORIES,
    rules: PUBLISHED_RULES,
    verifications: INITIAL_VERIFICATIONS,
    challenges: INITIAL_CHALLENGES,
    threads: INITIAL_THREADS,
    policies: INITIAL_POLICIES,
    petitions: INITIAL_PETITIONS,
    feedbackCases: INITIAL_FEEDBACK,
    qaQuestions: INITIAL_QA,
    events: INITIAL_EVENTS,
    rsvpEventIds: ['ev-jm-1'],
    followedSlugs: ['james-mwangi'],
    pledgedSlugs: [],
    roadmapTasks: generateComplianceRoadmap('mca', '2026-12-11'),
    clearances: INITIAL_CLEARANCES,
    signatures: INITIAL_SIGNATURES,
    ledger: INITIAL_LEDGER,
    financeAccountLodged: {
      bankName: 'KCB Bank Kenya — Nairobi West Branch',
      accountMasked: '**** 4821',
      lodgedOn: '2026-12-02',
    },
    constellations: INITIAL_CONSTELLATIONS,
    needs: INITIAL_NEEDS,
    projects: INITIAL_PROJECTS,
    budgetVotes: null,
    hakiLedger: INITIAL_HAKI_LEDGER,
    auditLog: [
      {
        id: 'aud-1',
        actor: 'ORIP Secretariat',
        action: 'Published Charter v1.0 & Rules Snapshot (2026-12-01)',
        timestamp: '2026-12-01 09:00 EAT',
      },
      {
        id: 'aud-2',
        actor: 'System Guard',
        action: 'Verified Mary Wanjiku Charter Signature Hash',
        timestamp: '2026-12-08 08:30 EAT',
      },
    ],
  };
}

interface AppContextValue {
  state: PersistedAppState;
  hydrated: boolean;
  themePreference: ThemePreference;
  resolvedTheme: 'light' | 'dark';
  setThemePreference: (pref: ThemePreference) => void;
  cycleTheme: () => void;
  setLang: (lang: Language) => void;
  toggleDataSaver: () => void;
  toggleOfflineSimulated: () => void;
  loginAdmin: (email: string, password: string) => { ok: boolean; error?: string };
  logoutAdmin: () => void;
  setMinimalView: (enabled: boolean) => { ok: boolean; error?: string };
  updateProfile: (patch: Partial<MemberProfile>) => void;
  signCharter: (input: {
    name: string;
    orgName?: string;
    capacity: CharterSignatory['capacity'];
    countyName: string;
    seat?: SeatLevel;
    constituencyOrWard?: string;
    symbolName?: string;
    contact?: string;
    witnessName?: string;
    isPublic: boolean;
  }) => { ok: boolean; signatory?: CharterSignatory; error?: string };
  withdrawCharterSignature: (id: string) => void;
  toggleFollowAspirant: (slug: string) => void;
  togglePledgeAspirant: (slug: string, shareIdentity: boolean) => void;
  toggleEventRsvp: (eventId: string) => void;
  toggleRoadmapTask: (taskId: string) => void;
  cycleClearanceStatus: (id: string) => void;
  addOfflineSignature: (input: {
    supporterName: string;
    nationalId: string;
    pollingStation: string;
    wardName: string;
  }) => { ok: boolean; error?: string };
  syncOfflineSignatures: () => number;
  recordContribution: (input: {
    amountKes: number;
    description: string;
    channel: 'mpesa' | 'bank' | 'in_kind' | 'chama' | 'diaspora';
    sourceType: 'kenyan_citizen' | 'kenyan_resident' | 'foreign_entity' | 'state_corporation' | 'anonymous';
  }) => { ok: boolean; error?: string };
  recordExpense: (input: {
    amountKes: number;
    description: string;
    category: string;
    requestedBy: string;
    approvedBy: string;
  }) => { ok: boolean; error?: string };
  lodgeFinanceAccount: (bankName: string, accountLast4: string) => void;
  submitChallenge: (input: Omit<ChallengeReport, 'id' | 'status' | 'createdAt'>) => void;
  reviewVerification: (id: string, decision: 'approved' | 'rejected') => void;
  createForumThread: (input: { spaceName: string; spaceScope: ForumThread['spaceScope']; title: string; body: string }) => void;
  replyToThread: (threadId: string, body: string) => void;
  reportThread: (threadId: string) => void;
  votePolicyClause: (policyId: string, clauseId: string, stance: 'support' | 'oppose' | 'amend') => void;
  signPetition: (petitionId: string) => { ok: boolean; error?: string };
  createPetition: (input: { title: string; request: string; target: string; countyName: string; threshold: number }) => void;
  submitFeedback: (input: { category: string; wardName: string; body: string }) => string;
  upvoteQuestion: (qaId: string) => void;
  submitQuestion: (leaderName: string, wardName: string, question: string) => void;
  joinConstellation: (constellationId: string, candidateName: string, seat: SeatLevel, area: string) => { ok: boolean; error?: string };
  allocateSharedResource: (constellationId: string, resourceId: string, borrowerName: string) => void;
  fulfillNeed: (needId: string) => void;
  verifyProject: (projectId: string) => void;
  voteBudgetOption: (optionId: string) => void;
  awardHakiPoints: (action: string, label: string, points: number, refId: string) => { ok: boolean; error?: string };
  resetDemoData: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppStateProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<PersistedAppState>(createInitialState);
  const [hydrated, setHydrated] = useState(false);
  const [themePreference, setThemePreferenceState] = useState<ThemePreference>('system');
  const [resolvedTheme, setResolvedTheme] = useState<'light' | 'dark'>('light');

  const applyResolvedTheme = useCallback((pref: ThemePreference) => {
    if (typeof window === 'undefined') return;
    const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const isDark = pref === 'dark' || (pref === 'system' && systemDark);
    const root = document.documentElement;
    root.classList.add('no-theme-transition');
    if (isDark) {
      root.classList.add('dark');
      root.setAttribute('data-theme', 'dark');
      setResolvedTheme('dark');
    } else {
      root.classList.remove('dark');
      root.setAttribute('data-theme', 'light');
      setResolvedTheme('light');
    }
    void window.getComputedStyle(root).backgroundColor;
    window.requestAnimationFrame(() => {
      root.classList.remove('no-theme-transition');
    });
  }, []);

  useEffect(() => {
    let cancelled = false;
    queueMicrotask(() => {
      if (cancelled) return;
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved) as Partial<PersistedAppState>;
          setState((prev) => ({ ...prev, ...parsed }));
        }
        const savedTheme =
          (localStorage.getItem(THEME_STORAGE_KEY) as ThemePreference | null) || 'system';
        setThemePreferenceState(savedTheme);
        applyResolvedTheme(savedTheme);
      } catch {
        // Ignore storage errors
      } finally {
        document.documentElement.setAttribute('data-hydrated', 'true');
        setHydrated(true);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [applyResolvedTheme]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors
    }
  }, [state, hydrated]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const handler = () => {
      if (themePreference === 'system') {
        applyResolvedTheme('system');
      }
    };
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, [themePreference, applyResolvedTheme]);

  const setThemePreference = useCallback(
    (pref: ThemePreference) => {
      setThemePreferenceState(pref);
      try {
        localStorage.setItem(THEME_STORAGE_KEY, pref);
      } catch {
        // ignore
      }
      applyResolvedTheme(pref);
    },
    [applyResolvedTheme]
  );

  const cycleTheme = useCallback(() => {
    const next: ThemePreference =
      themePreference === 'system' ? 'light' : themePreference === 'light' ? 'dark' : 'system';
    setThemePreference(next);
  }, [themePreference, setThemePreference]);

  const setLang = useCallback((lang: Language) => {
    setState((prev) => ({
      ...prev,
      lang,
      profile: { ...prev.profile, preferredLang: lang },
    }));
  }, []);

  const toggleDataSaver = useCallback(() => {
    setState((prev) => ({ ...prev, dataSaver: !prev.dataSaver }));
  }, []);

  const toggleOfflineSimulated = useCallback(() => {
    setState((prev) => ({ ...prev, offlineSimulated: !prev.offlineSimulated }));
  }, []);

  const loginAdmin = useCallback((email: string, password: string) => {
    if (!verifyAdminCredentials(email, password)) {
      return { ok: false, error: 'Invalid admin email or temporary password.' };
    }
    setState((prev) => ({
      ...prev,
      adminAuthenticated: true,
      auditLog: [
        {
          id: `aud-${Date.now()}`,
          actor: TEMP_ADMIN_CREDENTIALS.displayName,
          action: 'Signed into Admin Controls',
          timestamp: 'Just now',
        },
        ...prev.auditLog,
      ],
    }));
    return { ok: true };
  }, []);

  const logoutAdmin = useCallback(() => {
    setState((prev) => ({
      ...prev,
      adminAuthenticated: false,
      auditLog: [
        {
          id: `aud-${Date.now()}`,
          actor: TEMP_ADMIN_CREDENTIALS.displayName,
          action: 'Signed out of Admin Controls',
          timestamp: 'Just now',
        },
        ...prev.auditLog,
      ],
    }));
  }, []);

  const setMinimalView = useCallback(
    (enabled: boolean) => {
      if (!state.adminAuthenticated) {
        return { ok: false, error: 'Admin sign-in is required to toggle Minimal View mode.' };
      }
      setState((prev) => ({
        ...prev,
        minimalView: enabled,
        auditLog: [
          {
            id: `aud-${Date.now()}`,
            actor: TEMP_ADMIN_CREDENTIALS.displayName,
            action: `${enabled ? 'Enabled' : 'Disabled'} Minimal View mode (i-Government, Aspirants, Portal ${enabled ? 'locked' : 'unlocked'})`,
            timestamp: 'Just now',
          },
          ...prev.auditLog,
        ],
      }));
      return { ok: true };
    },
    [state.adminAuthenticated]
  );

  const updateProfile = useCallback((patch: Partial<MemberProfile>) => {
    setState((prev) => {
      const nextProfile = { ...prev.profile, ...patch };
      const nextTasks =
        patch.seatSought && patch.seatSought !== prev.profile.seatSought
          ? generateComplianceRoadmap(patch.seatSought, '2026-12-11', prev.rules)
          : prev.roadmapTasks;
      return {
        ...prev,
        profile: nextProfile,
        roadmapTasks: nextTasks,
      };
    });
  }, []);

  const signCharter = useCallback(
    (input: {
      name: string;
      orgName?: string;
      capacity: CharterSignatory['capacity'];
      countyName: string;
      seat?: SeatLevel;
      constituencyOrWard?: string;
      symbolName?: string;
      contact?: string;
      witnessName?: string;
      isPublic: boolean;
    }) => {
      const trimmed = input.name.trim();
      if (trimmed.length < 3) {
        return { ok: false, error: 'Please enter your full legal name (at least 3 characters).' };
      }
      const already = state.signatories.find(
        (s) => s.name.toLowerCase() === trimmed.toLowerCase() && !s.withdrawnAt
      );
      if (already) {
        return { ok: true, signatory: already };
      }
      const signedAt = new Date().toISOString();
      const signatureHash = computeDeterministicHash(`${trimmed}|2027|${signedAt}`);
      const signatory: CharterSignatory = {
        id: `sig-${Date.now()}`,
        name: trimmed,
        orgName: input.orgName?.trim() || undefined,
        capacity: input.capacity,
        countyName: input.countyName,
        seat: input.seat,
        constituencyOrWard: input.constituencyOrWard?.trim() || undefined,
        symbolName: input.symbolName?.trim() || undefined,
        contact: input.contact?.trim() || undefined,
        witnessName: input.witnessName?.trim() || undefined,
        signedAt,
        signatureHash,
        isPublic: input.isPublic,
        version: 2027,
      };
      setState((prev) => ({
        ...prev,
        signatories: [signatory, ...prev.signatories],
        profile: {
          ...prev.profile,
          charterSignedHash: signatureHash,
          identityLevel: prev.profile.category === 'aspirant' || prev.profile.category === 'leader' ? 'L3' : prev.profile.identityLevel,
        },
        auditLog: [
          {
            id: `aud-${Date.now()}`,
            actor: trimmed,
            action: `Signed The Independents Charter 2027 (${input.capacity})`,
            timestamp: 'Just now',
          },
          ...prev.auditLog,
        ],
      }));
      return { ok: true, signatory };
    },
    [state.signatories]
  );

  const withdrawCharterSignature = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      signatories: prev.signatories.map((s) =>
        s.id === id ? { ...s, withdrawnAt: new Date().toISOString() } : s
      ),
      auditLog: [
        {
          id: `aud-${Date.now()}`,
          actor: prev.profile.displayName,
          action: `Withdrew Charter signature (${id}) — audit trail retained`,
          timestamp: 'Just now',
        },
        ...prev.auditLog,
      ],
    }));
  }, []);

  const toggleFollowAspirant = useCallback((slug: string) => {
    setState((prev) => {
      const exists = prev.followedSlugs.includes(slug);
      return {
        ...prev,
        followedSlugs: exists ? prev.followedSlugs.filter((s) => s !== slug) : [...prev.followedSlugs, slug],
      };
    });
  }, []);

  const togglePledgeAspirant = useCallback((slug: string, shareIdentity: boolean) => {
    setState((prev) => {
      const exists = prev.pledgedSlugs.some((p) => p.slug === slug);
      return {
        ...prev,
        pledgedSlugs: exists
          ? prev.pledgedSlugs.filter((p) => p.slug !== slug)
          : [...prev.pledgedSlugs, { slug, shareIdentity }],
      };
    });
  }, []);

  const toggleEventRsvp = useCallback((eventId: string) => {
    setState((prev) => {
      const exists = prev.rsvpEventIds.includes(eventId);
      return {
        ...prev,
        rsvpEventIds: exists ? prev.rsvpEventIds.filter((id) => id !== eventId) : [...prev.rsvpEventIds, eventId],
        events: prev.events.map((ev) =>
          ev.id === eventId ? { ...ev, rsvpCount: Math.max(0, ev.rsvpCount + (exists ? -1 : 1)) } : ev
        ),
      };
    });
  }, []);

  const toggleRoadmapTask = useCallback((taskId: string) => {
    setState((prev) => ({
      ...prev,
      roadmapTasks: prev.roadmapTasks.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task
      ),
    }));
  }, []);

  const cycleClearanceStatus = useCallback((id: string) => {
    const order: ClearanceItem['status'][] = ['not_started', 'submitted', 'cleared'];
    setState((prev) => ({
      ...prev,
      clearances: prev.clearances.map((item) => {
        if (item.id !== id) return item;
        const idx = order.indexOf(item.status);
        const nextStatus = order[(idx + 1) % order.length];
        return {
          ...item,
          status: nextStatus,
          referenceCode: nextStatus !== 'not_started' && !item.referenceCode ? `${item.agency}-2026-${Math.floor(1000 + Math.random() * 8999)}` : item.referenceCode,
        };
      }),
    }));
  }, []);

  const addOfflineSignature = useCallback(
    (input: { supporterName: string; nationalId: string; pollingStation: string; wardName: string }) => {
      const clientUuid = `cap-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      const validation = validateSignatureCapture(
        state.signatures,
        input.supporterName,
        input.nationalId,
        clientUuid
      );
      if (!validation.valid || !validation.idHash || !validation.maskedId) {
        return { ok: false, error: validation.error };
      }

      const capture: SignatureCapture = {
        clientUuid,
        supporterName: input.supporterName.trim(),
        nationalIdMasked: validation.maskedId,
        nationalIdHash: validation.idHash,
        pollingStation: input.pollingStation,
        wardName: input.wardName,
        capturedAt: new Date().toISOString(),
        syncStatus: state.offlineSimulated ? 'queued_offline' : 'synced',
      };

      setState((prev) => ({
        ...prev,
        signatures: [capture, ...prev.signatures],
      }));
      return { ok: true };
    },
    [state.signatures, state.offlineSimulated]
  );

  const syncOfflineSignatures = useCallback(() => {
    let syncedCount = 0;
    setState((prev) => {
      syncedCount = prev.signatures.filter((s) => s.syncStatus === 'queued_offline').length;
      return {
        ...prev,
        offlineSimulated: false,
        signatures: prev.signatures.map((s) => ({ ...s, syncStatus: 'synced' })),
      };
    });
    return syncedCount;
  }, []);

  const recordContribution = useCallback(
    (input: {
      amountKes: number;
      description: string;
      channel: 'mpesa' | 'bank' | 'in_kind' | 'chama' | 'diaspora';
      sourceType: 'kenyan_citizen' | 'kenyan_resident' | 'foreign_entity' | 'state_corporation' | 'anonymous';
    }) => {
      const elig = checkDonorEligibility(input.amountKes, input.sourceType);
      if (!elig.allowed) {
        return { ok: false, error: elig.reason };
      }
      const txnId = `TXN-${String(Math.floor(100 + Math.random() * 899))}`;
      const creditAccount = input.channel === 'in_kind' ? 'in_kind_donations' : 'donations';
      const legA: LedgerEntry = {
        id: `led-${Date.now()}-a`,
        txnId,
        account: 'cash_bank',
        debitKes: input.amountKes,
        creditKes: 0,
        description: input.description.trim() || `Contribution via ${input.channel.toUpperCase()}`,
        category: input.channel === 'in_kind' ? 'In-Kind Valuation' : 'Campaign Contribution',
        requestedBy: state.profile.displayName,
        channel: input.channel,
        postedAt: new Date().toISOString().slice(0, 10),
      };
      const legB: LedgerEntry = {
        ...legA,
        id: `led-${Date.now()}-b`,
        account: creditAccount,
        debitKes: 0,
        creditKes: input.amountKes,
      };
      const check = validateLedgerTransaction([legA, legB]);
      if (!check.valid) {
        return { ok: false, error: check.error };
      }
      setState((prev) => ({
        ...prev,
        ledger: [legA, legB, ...prev.ledger],
      }));
      return { ok: true };
    },
    [state.profile.displayName]
  );

  const recordExpense = useCallback(
    (input: { amountKes: number; description: string; category: string; requestedBy: string; approvedBy: string }) => {
      if (input.amountKes <= 0) {
        return { ok: false, error: 'Expense amount must be greater than KES 0.' };
      }
      if (!canApproveExpense(input.requestedBy, input.approvedBy)) {
        return {
          ok: false,
          error: 'Dual-control guard: The expense approver cannot be the same person who requested it.',
        };
      }
      const txnId = `TXN-${String(Math.floor(100 + Math.random() * 899))}`;
      const legA: LedgerEntry = {
        id: `led-${Date.now()}-a`,
        txnId,
        account: 'expenses',
        debitKes: input.amountKes,
        creditKes: 0,
        description: input.description.trim(),
        category: input.category,
        requestedBy: input.requestedBy,
        approvedBy: input.approvedBy,
        postedAt: new Date().toISOString().slice(0, 10),
      };
      const legB: LedgerEntry = {
        ...legA,
        id: `led-${Date.now()}-b`,
        account: 'cash_bank',
        debitKes: 0,
        creditKes: input.amountKes,
      };
      const check = validateLedgerTransaction([legA, legB]);
      if (!check.valid) {
        return { ok: false, error: check.error };
      }
      setState((prev) => ({
        ...prev,
        ledger: [legA, legB, ...prev.ledger],
      }));
      return { ok: true };
    },
    []
  );

  const lodgeFinanceAccount = useCallback((bankName: string, accountLast4: string) => {
    setState((prev) => ({
      ...prev,
      financeAccountLodged: {
        bankName: bankName.trim(),
        accountMasked: `**** ${accountLast4.trim().slice(-4)}`,
        lodgedOn: new Date().toISOString().slice(0, 10),
      },
    }));
  }, []);

  const submitChallenge = useCallback((input: Omit<ChallengeReport, 'id' | 'status' | 'createdAt'>) => {
    const newItem: ChallengeReport = {
      ...input,
      id: `ch-${Date.now()}`,
      status: 'new',
      createdAt: new Date().toISOString().slice(0, 10),
    };
    setState((prev) => ({
      ...prev,
      challenges: [newItem, ...prev.challenges],
      auditLog: [
        {
          id: `aud-${Date.now()}`,
          actor: input.anonymous ? 'Anonymous Reporter' : prev.profile.displayName,
          action: `Logged ORIP Challenge (${input.category})`,
          timestamp: 'Just now',
        },
        ...prev.auditLog,
      ],
    }));
  }, []);

  const reviewVerification = useCallback((id: string, decision: 'approved' | 'rejected') => {
    setState((prev) => ({
      ...prev,
      verifications: prev.verifications.map((v) => (v.id === id ? { ...v, status: decision } : v)),
      auditLog: [
        {
          id: `aud-${Date.now()}`,
          actor: 'ORIP Officer (MFA Verified)',
          action: `${decision === 'approved' ? 'Approved' : 'Rejected'} verification ${id}`,
          timestamp: 'Just now',
        },
        ...prev.auditLog,
      ],
    }));
  }, []);

  const createForumThread = useCallback(
    (input: { spaceName: string; spaceScope: ForumThread['spaceScope']; title: string; body: string }) => {
      const thread: ForumThread = {
        id: `th-${Date.now()}`,
        spaceName: input.spaceName,
        spaceScope: input.spaceScope,
        title: input.title.trim(),
        authorName: state.profile.displayName,
        authorVerifiedLeader: state.profile.identityLevel === 'L3',
        body: input.body.trim(),
        replies: [],
        reactionsCount: 1,
        reportCount: 0,
        hiddenByModeration: false,
        createdAt: new Date().toISOString().slice(0, 10),
      };
      setState((prev) => ({
        ...prev,
        threads: [thread, ...prev.threads],
      }));
    },
    [state.profile.displayName, state.profile.identityLevel]
  );

  const replyToThread = useCallback(
    (threadId: string, body: string) => {
      if (!body.trim()) return;
      setState((prev) => ({
        ...prev,
        threads: prev.threads.map((th) =>
          th.id === threadId
            ? {
                ...th,
                replies: [
                  ...th.replies,
                  {
                    id: `rep-${Date.now()}`,
                    authorName: prev.profile.displayName,
                    isOfficialResponse: prev.profile.identityLevel === 'L3',
                    body: body.trim(),
                    createdAt: new Date().toISOString().slice(0, 10),
                  },
                ],
              }
            : th
        ),
      }));
    },
    []
  );

  const reportThread = useCallback((threadId: string) => {
    setState((prev) => ({
      ...prev,
      threads: prev.threads.map((th) => {
        if (th.id !== threadId) return th;
        const nextReports = th.reportCount + 1;
        return {
          ...th,
          reportCount: nextReports,
          hiddenByModeration: nextReports >= 5,
        };
      }),
    }));
  }, []);

  const votePolicyClause = useCallback((policyId: string, clauseId: string, stance: 'support' | 'oppose' | 'amend') => {
    setState((prev) => ({
      ...prev,
      policies: prev.policies.map((pol) => {
        if (pol.id !== policyId) return pol;
        return {
          ...pol,
          clauses: pol.clauses.map((cl) => {
            if (cl.id !== clauseId) return cl;
            const prevStance = cl.userStance;
            if (prevStance === stance) return cl;
            return {
              ...cl,
              supportCount: cl.supportCount + (stance === 'support' ? 1 : 0) - (prevStance === 'support' ? 1 : 0),
              opposeCount: cl.opposeCount + (stance === 'oppose' ? 1 : 0) - (prevStance === 'oppose' ? 1 : 0),
              amendCount: cl.amendCount + (stance === 'amend' ? 1 : 0) - (prevStance === 'amend' ? 1 : 0),
              userStance: stance,
            };
          }),
        };
      }),
    }));
  }, []);

  const signPetition = useCallback(
    (petitionId: string) => {
      const target = state.petitions.find((p) => p.id === petitionId);
      if (!target) return { ok: false, error: 'Petition not found.' };
      if (target.signedByUser) {
        return { ok: false, error: 'Duplicate signature prevented: you already signed this petition.' };
      }
      setState((prev) => ({
        ...prev,
        petitions: prev.petitions.map((p) =>
          p.id === petitionId ? { ...p, signedByUser: true, signatureCount: p.signatureCount + 1 } : p
        ),
      }));
      return { ok: true };
    },
    [state.petitions]
  );

  const createPetition = useCallback(
    (input: { title: string; request: string; target: string; countyName: string; threshold: number }) => {
      const pet: PetitionItem = {
        id: `pet-${Date.now()}`,
        title: input.title.trim(),
        request: input.request.trim(),
        target: input.target.trim(),
        countyName: input.countyName,
        threshold: input.threshold,
        signatureCount: 1,
        status: 'open',
        signedByUser: true,
        deadline: '2027-03-15',
      };
      setState((prev) => ({
        ...prev,
        petitions: [pet, ...prev.petitions],
      }));
    },
    []
  );

  const submitFeedback = useCallback((input: { category: string; wardName: string; body: string }) => {
    const caseNo = `IGOV-2027-${String(Math.floor(1000 + Math.random() * 8999))}`;
    const item: FeedbackCase = {
      caseNo,
      category: input.category,
      wardName: input.wardName,
      body: input.body.trim(),
      status: 'open',
      slaDueAt: '2026-12-16',
      createdAt: new Date().toISOString().slice(0, 10),
    };
    setState((prev) => ({
      ...prev,
      feedbackCases: [item, ...prev.feedbackCases],
    }));
    return caseNo;
  }, []);

  const upvoteQuestion = useCallback((qaId: string) => {
    setState((prev) => ({
      ...prev,
      qaQuestions: prev.qaQuestions.map((q) => {
        if (q.id !== qaId) return q;
        const next = !q.upvotedByUser;
        return { ...q, upvotedByUser: next, upvotes: q.upvotes + (next ? 1 : -1) };
      }),
    }));
  }, []);

  const submitQuestion = useCallback((leaderName: string, wardName: string, question: string) => {
    const item: QAQuestion = {
      id: `qa-${Date.now()}`,
      leaderName,
      wardName,
      question: question.trim(),
      authorName: state.profile.displayName,
      upvotes: 1,
      upvotedByUser: true,
      createdAt: new Date().toISOString().slice(0, 10),
    };
    setState((prev) => ({
      ...prev,
      qaQuestions: [item, ...prev.qaQuestions],
    }));
  }, [state.profile.displayName]);

  const joinConstellation = useCallback(
    (constellationId: string, candidateName: string, seat: SeatLevel, area: string) => {
      const target = state.constellations.find((c) => c.id === constellationId);
      if (!target) return { ok: false, error: 'Constellation not found.' };
      const check = canJoinConstellation(target.members, seat, area);
      if (!check.allowed) {
        return { ok: false, error: check.reason };
      }
      setState((prev) => ({
        ...prev,
        constellations: prev.constellations.map((c) =>
          c.id === constellationId
            ? {
                ...c,
                members: [
                  ...c.members,
                  { campaignId: `camp-${Date.now()}`, candidateName: candidateName.trim(), seat, area: area.trim() },
                ],
              }
            : c
        ),
      }));
      return { ok: true };
    },
    [state.constellations]
  );

  const allocateSharedResource = useCallback((constellationId: string, resourceId: string, borrowerName: string) => {
    setState((prev) => {
      const targetConst = prev.constellations.find((c) => c.id === constellationId);
      const res = targetConst?.sharedResources.find((r) => r.id === resourceId);
      if (!res) return prev;
      const txnId = `TXN-ALLOC-${Math.floor(100 + Math.random() * 899)}`;
      const legA: LedgerEntry = {
        id: `led-${Date.now()}-a`,
        txnId,
        account: 'cash_bank',
        debitKes: res.fairValueKes,
        creditKes: 0,
        description: `Commons In-Kind Allocation: ${res.description} (${borrowerName})`,
        category: 'Constellation Compliance Guard',
        requestedBy: borrowerName,
        channel: 'in_kind',
        postedAt: new Date().toISOString().slice(0, 10),
      };
      const legB: LedgerEntry = {
        ...legA,
        id: `led-${Date.now()}-b`,
        account: 'in_kind_donations',
        debitKes: 0,
        creditKes: res.fairValueKes,
      };
      return {
        ...prev,
        constellations: prev.constellations.map((c) =>
          c.id === constellationId
            ? {
                ...c,
                sharedResources: c.sharedResources.map((r) =>
                  r.id === resourceId ? { ...r, status: 'allocated', bookedBy: borrowerName } : r
                ),
              }
            : c
        ),
        ledger: [legA, legB, ...prev.ledger],
      };
    });
  }, []);

  const fulfillNeed = useCallback((needId: string) => {
    setState((prev) => ({
      ...prev,
      needs: prev.needs.map((n) => (n.id === needId ? { ...n, status: n.status === 'open' ? 'pledged' : 'fulfilled' } : n)),
    }));
  }, []);

  const awardHakiPoints = useCallback((action: string, label: string, points: number, refId: string) => {
    if (!isValidHakiPointAction(action)) {
      return {
        ok: false,
        error: `Incentive Firewall blocked "${action}": Haki Points can only be awarded for verified non-partisan civic actions, never candidate support or pledges.`,
      };
    }
    const already = state.hakiLedger.some((e) => e.action === action && e.refId === refId);
    if (already) {
      return { ok: false, error: 'You already earned Haki Points for this verified action.' };
    }
    const entry: HakiPointEntry = {
      id: `hk-${Date.now()}`,
      action: action as HakiAction,
      label,
      points,
      refId,
      createdAt: new Date().toISOString().slice(0, 10),
    };
    setState((prev) => ({
      ...prev,
      hakiLedger: [entry, ...prev.hakiLedger],
      profile: { ...prev.profile, hakiPoints: prev.profile.hakiPoints + points },
    }));
    return { ok: true };
  }, [state.hakiLedger]);

  const verifyProject = useCallback(
    (projectId: string) => {
      setState((prev) => {
        const target = prev.projects.find((p) => p.id === projectId);
        if (!target || target.verifiedByUser) return prev;
        return {
          ...prev,
          projects: prev.projects.map((p) =>
            p.id === projectId ? { ...p, verifiedByUser: true, verificationsCount: p.verificationsCount + 1 } : p
          ),
        };
      });
      awardHakiPoints('verify_project', `Verified public project ${projectId}`, 30, projectId);
    },
    [awardHakiPoints]
  );

  const voteBudgetOption = useCallback(
    (optionId: string) => {
      if (state.budgetVotes) return;
      setState((prev) => ({
        ...prev,
        budgetVotes: { optionId },
      }));
      awardHakiPoints('vote_budget', `Voted in Bajeti Yangu ward round`, 25, 'round-2027-nw');
    },
    [state.budgetVotes, awardHakiPoints]
  );

  const resetDemoData = useCallback(() => {
    const fresh = createInitialState();
    setState(fresh);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
    } catch {
      // ignore
    }
  }, []);

  return (
    <AppContext.Provider
      value={{
        state,
        hydrated,
        themePreference,
        resolvedTheme,
        setThemePreference,
        cycleTheme,
        setLang,
        toggleDataSaver,
        toggleOfflineSimulated,
        loginAdmin,
        logoutAdmin,
        setMinimalView,
        updateProfile,
        signCharter,
        withdrawCharterSignature,
        toggleFollowAspirant,
        togglePledgeAspirant,
        toggleEventRsvp,
        toggleRoadmapTask,
        cycleClearanceStatus,
        addOfflineSignature,
        syncOfflineSignatures,
        recordContribution,
        recordExpense,
        lodgeFinanceAccount,
        submitChallenge,
        reviewVerification,
        createForumThread,
        replyToThread,
        reportThread,
        votePolicyClause,
        signPetition,
        createPetition,
        submitFeedback,
        upvoteQuestion,
        submitQuestion,
        joinConstellation,
        allocateSharedResource,
        fulfillNeed,
        verifyProject,
        voteBudgetOption,
        awardHakiPoints,
        resetDemoData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppState(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useAppState must be used inside AppStateProvider');
  return ctx;
}

export { INITIAL_BUDGET_OPTIONS };
