import type { ComplianceTask, RuleRecord, SeatLevel } from './types';

export const PUBLISHED_RULES: RuleRecord[] = [
  {
    id: 'r-cooling-off',
    office: null,
    key: 'party_cooling_off_days',
    label: {
      en: 'Non-membership cooling-off period',
      sw: 'Muda wa kutokuwa mwanachama wa chama',
    },
    value: 90,
    displayValue: {
      en: 'At least 3 months (90 days) before nomination',
      sw: 'Angalau miezi 3 (siku 90) kabla ya uteuzi',
    },
    sourceUrl: 'https://www.iebc.or.ke/uploads/resources/Elections_Act_2011.pdf',
    sourceNote: 'Constitution Art. 85 & Elections Act s. 22 / s. 32',
    effectiveFrom: '2026-01-01',
    status: 'published',
    verifiedAt: '2026-11-15',
  },
  {
    id: 'r-finance-account',
    office: null,
    key: 'finance_account_deadline',
    label: {
      en: 'Campaign financing bank account lodgment',
      sw: 'Uwasilishaji wa akaunti ya fedha za kampeni',
    },
    value: '2027-02-10',
    displayValue: {
      en: 'On or before 10 February 2027',
      sw: 'Mnamo au kabla ya 10 Februari 2027',
    },
    sourceUrl: 'https://www.iebc.or.ke/resources/?campaign-finance',
    sourceNote: 'Election Campaign Financing Act (subject to statutory notice)',
    effectiveFrom: '2026-01-01',
    status: 'published',
    verifiedAt: '2026-12-01',
  },
  {
    id: 'r-symbol-deadline',
    office: null,
    key: 'symbol_submission_deadline',
    label: {
      en: 'Independent symbol & intent submission',
      sw: 'Uwasilishaji wa alama ya mgombea huru',
    },
    value: '2027-05-09',
    displayValue: {
      en: '8–9 May 2027 (90 days before General Election)',
      sw: '8–9 Mei 2027 (siku 90 kabla ya Uchaguzi Mkuu)',
    },
    sourceUrl: 'https://www.iebc.or.ke/elections/2027-calendar',
    sourceNote: 'IEBC 2027 General Election Calendar (90-day statutory window)',
    effectiveFrom: '2026-01-01',
    status: 'published',
    verifiedAt: '2026-11-28',
  },
  {
    id: 'r-pres-sigs',
    office: 'president',
    key: 'supporters_required',
    label: {
      en: 'Registered voter supporters required',
      sw: 'Wapiga kura wanaohitajika kutia sahihi',
    },
    value: 48000,
    displayValue: {
      en: '2,000 voters in each of at least 24 counties (48,000+)',
      sw: 'Wapiga kura 2,000 katika angalau kaunti 24 (48,000+)',
    },
    sourceUrl: 'https://www.iebc.or.ke/uploads/resources/Constitution_of_Kenya_2010.pdf',
    sourceNote: 'Constitution Art. 137(1)(d)',
    effectiveFrom: '2026-01-01',
    status: 'published',
    verifiedAt: '2026-11-20',
  },
  {
    id: 'r-gov-sigs',
    office: 'governor',
    key: 'supporters_required',
    label: {
      en: 'Registered voter supporters required',
      sw: 'Wapiga kura wanaohitajika kutia sahihi',
    },
    value: 500,
    displayValue: {
      en: '500 registered voters in the County',
      sw: 'Wapiga kura 500 waliosajiliwa katika Kaunti',
    },
    sourceUrl: 'https://www.iebc.or.ke/uploads/resources/Elections_Act_2011.pdf',
    sourceNote: 'Elections (General) Regulations',
    effectiveFrom: '2026-01-01',
    status: 'published',
    verifiedAt: '2026-11-20',
  },
  {
    id: 'r-sen-sigs',
    office: 'senator',
    key: 'supporters_required',
    label: {
      en: 'Registered voter supporters required',
      sw: 'Wapiga kura wanaohitajika kutia sahihi',
    },
    value: 2000,
    displayValue: {
      en: '2,000 registered voters in the County',
      sw: 'Wapiga kura 2,000 waliosajiliwa katika Kaunti',
    },
    sourceUrl: 'https://www.iebc.or.ke/uploads/resources/Elections_Act_2011.pdf',
    sourceNote: 'Elections Act s. 24 & Regulations',
    effectiveFrom: '2026-01-01',
    status: 'published',
    verifiedAt: '2026-11-20',
  },
  {
    id: 'r-wrep-sigs',
    office: 'woman_rep',
    key: 'supporters_required',
    label: {
      en: 'Registered voter supporters required',
      sw: 'Wapiga kura wanaohitajika kutia sahihi',
    },
    value: 2000,
    displayValue: {
      en: '2,000 registered voters in the County',
      sw: 'Wapiga kura 2,000 waliosajiliwa katika Kaunti',
    },
    sourceUrl: 'https://www.iebc.or.ke/uploads/resources/Elections_Act_2011.pdf',
    sourceNote: 'Elections Act & Regulations',
    effectiveFrom: '2026-01-01',
    status: 'published',
    verifiedAt: '2026-11-20',
  },
  {
    id: 'r-mp-sigs',
    office: 'mp',
    key: 'supporters_required',
    label: {
      en: 'Registered voter supporters required',
      sw: 'Wapiga kura wanaohitajika kutia sahihi',
    },
    value: 1000,
    displayValue: {
      en: '1,000 registered voters in the Constituency',
      sw: 'Wapiga kura 1,000 katika Eneo Bunge',
    },
    sourceUrl: 'https://www.iebc.or.ke/uploads/resources/Elections_Act_2011.pdf',
    sourceNote: 'Elections Act s. 24(1)(b) & Art. 99',
    effectiveFrom: '2026-01-01',
    status: 'published',
    verifiedAt: '2026-11-20',
  },
  {
    id: 'r-mca-sigs',
    office: 'mca',
    key: 'supporters_required',
    label: {
      en: 'Registered voter supporters required',
      sw: 'Wapiga kura wanaohitajika kutia sahihi',
    },
    value: 500,
    displayValue: {
      en: '500 registered voters in the Ward',
      sw: 'Wapiga kura 500 katika Kata',
    },
    sourceUrl: 'https://www.iebc.or.ke/uploads/resources/Elections_Act_2011.pdf',
    sourceNote: 'Elections Act s. 25 & Art. 193',
    effectiveFrom: '2026-01-01',
    status: 'published',
    verifiedAt: '2026-11-20',
  },
  {
    id: 'r-mp-fee',
    office: 'mp',
    key: 'nomination_fee_kes',
    label: {
      en: 'IEBC nomination fee',
      sw: 'Ada ya uteuzi ya IEBC',
    },
    value: 20000,
    displayValue: {
      en: 'KES 20,000 (KES 10,000 for Youth / Women / PWD)',
      sw: 'KES 20,000 (KES 10,000 kwa Vijana / Wanawake / Watu wenye Ulemavu)',
    },
    sourceUrl: 'https://www.iebc.or.ke/resources/?nomination-fees',
    sourceNote: 'IEBC Nomination Fee Schedule (verify 2027 Gazette notice)',
    effectiveFrom: '2026-01-01',
    status: 'published',
    verifiedAt: '2026-11-25',
  },
  {
    id: 'r-gov-fee',
    office: 'governor',
    key: 'nomination_fee_kes',
    label: {
      en: 'IEBC nomination fee',
      sw: 'Ada ya uteuzi ya IEBC',
    },
    value: 50000,
    displayValue: {
      en: 'KES 50,000 (KES 25,000 for Youth / Women / PWD)',
      sw: 'KES 50,000 (KES 25,000 kwa Vijana / Wanawake / Watu wenye Ulemavu)',
    },
    sourceUrl: 'https://www.iebc.or.ke/resources/?nomination-fees',
    sourceNote: 'IEBC Nomination Fee Schedule',
    effectiveFrom: '2026-01-01',
    status: 'published',
    verifiedAt: '2026-11-25',
  },
  {
    id: 'r-mca-fee',
    office: 'mca',
    key: 'nomination_fee_kes',
    label: {
      en: 'IEBC nomination fee',
      sw: 'Ada ya uteuzi ya IEBC',
    },
    value: 5000,
    displayValue: {
      en: 'KES 5,000 (KES 2,500 for Youth / Women / PWD)',
      sw: 'KES 5,000 (KES 2,500 kwa Vijana / Wanawake / Watu wenye Ulemavu)',
    },
    sourceUrl: 'https://www.iebc.or.ke/resources/?nomination-fees',
    sourceNote: 'IEBC Nomination Fee Schedule',
    effectiveFrom: '2026-01-01',
    status: 'published',
    verifiedAt: '2026-11-25',
  },
  {
    id: 'r-gov-degree',
    office: 'governor',
    key: 'degree_required',
    label: {
      en: 'University degree requirement',
      sw: 'Sharti la shahada ya chuo kikuu',
    },
    value: true,
    displayValue: {
      en: 'Recognised university degree required (Art. 180 / s. 22)',
      sw: 'Shahada ya chuo kikuu kinachotambuliwa inahitajika',
    },
    sourceUrl: 'https://www.iebc.or.ke/uploads/resources/Elections_Act_2011.pdf',
    sourceNote: 'Constitution Art. 180(2) & Elections Act s. 22(2)',
    effectiveFrom: '2026-01-01',
    status: 'published',
    verifiedAt: '2026-11-20',
  },
  {
    id: 'r-dispute-lodge',
    office: null,
    key: 'dispute_lodge_deadline',
    label: {
      en: 'Nomination dispute filing window',
      sw: 'Muda wa kuwasilisha malalamiko ya uteuzi',
    },
    value: '2027-06-12',
    displayValue: {
      en: 'Lodge by 12 June 2027 · Resolve by 23 June 2027',
      sw: 'Wasilisha kufikia 12 Juni 2027 · Tatua kufikia 23 Juni 2027',
    },
    sourceUrl: 'https://www.iebc.or.ke/elections/2027-calendar',
    sourceNote: 'IEBC Dispute Resolution Committee Calendar',
    effectiveFrom: '2026-01-01',
    status: 'published',
    verifiedAt: '2026-12-01',
  },
  {
    id: 'r-election-day',
    office: null,
    key: 'election_day',
    label: {
      en: '2027 General Election Date',
      sw: 'Tarehe ya Uchaguzi Mkuu 2027',
    },
    value: '2027-08-10',
    displayValue: {
      en: 'Tuesday, 10 August 2027',
      sw: 'Jumanne, 10 Agosti 2027',
    },
    sourceUrl: 'https://www.iebc.or.ke/uploads/resources/Constitution_of_Kenya_2010.pdf',
    sourceNote: 'Constitution Art. 101, 136, 177, 180 (Second Tuesday of August)',
    effectiveFrom: '2026-01-01',
    status: 'published',
    verifiedAt: '2026-12-01',
  },
];

/**
 * Mirrors Postgres rule_value(p_office, p_key, p_on):
 * Prefers office-specific published rule over general (office = null) rule,
 * ordered by most recent effectiveFrom on or before p_on.
 */
export function resolveRuleValue(
  rules: RuleRecord[],
  office: SeatLevel,
  key: string,
  onDate = '2026-12-11'
): RuleRecord | null {
  const candidates = rules.filter((r) => {
    if (r.key !== key || r.status !== 'published') return false;
    if (r.office !== office && r.office !== null) return false;
    if (r.effectiveFrom > onDate) return false;
    if (r.effectiveTo && r.effectiveTo < onDate) return false;
    return true;
  });

  if (candidates.length === 0) return null;

  candidates.sort((a, b) => {
    const aSpecific = a.office !== null ? 1 : 0;
    const bSpecific = b.office !== null ? 1 : 0;
    if (aSpecific !== bSpecific) return bSpecific - aSpecific;
    return b.effectiveFrom.localeCompare(a.effectiveFrom);
  });

  return candidates[0];
}

export function formatDaysRemaining(targetDateIso: string, fromDateIso = '2026-12-11'): number {
  const target = Date.parse(`${targetDateIso}T00:00:00Z`);
  const from = Date.parse(`${fromDateIso}T00:00:00Z`);
  if (Number.isNaN(target) || Number.isNaN(from)) return 0;
  return Math.ceil((target - from) / (1000 * 60 * 60 * 24));
}

export function generateComplianceRoadmap(
  office: SeatLevel,
  fromDateIso = '2026-12-11',
  rules: RuleRecord[] = PUBLISHED_RULES
): ComplianceTask[] {
  const supporterRule = resolveRuleValue(rules, office, 'supporters_required', fromDateIso);
  const financeRule = resolveRuleValue(rules, office, 'finance_account_deadline', fromDateIso);
  const symbolRule = resolveRuleValue(rules, office, 'symbol_submission_deadline', fromDateIso);
  const disputeRule = resolveRuleValue(rules, office, 'dispute_lodge_deadline', fromDateIso);
  const electionRule = resolveRuleValue(rules, office, 'election_day', fromDateIso);

  const financeDate = typeof financeRule?.value === 'string' ? financeRule.value : '2027-02-10';
  const symbolDate = typeof symbolRule?.value === 'string' ? symbolRule.value : '2027-05-09';
  const disputeDate = typeof disputeRule?.value === 'string' ? disputeRule.value : '2027-06-12';
  const electionDate = typeof electionRule?.value === 'string' ? electionRule.value : '2027-08-10';
  const supporterCount = typeof supporterRule?.value === 'number' ? supporterRule.value : 500;

  return [
    {
      id: 'task-party-resign',
      title: {
        en: 'Obtain ORPP non-party membership clearance (90+ days prior)',
        sw: 'Pata uthibitisho wa ORPP kutokuwa mwanachama wa chama (siku 90+)',
      },
      category: 'clearances',
      dueDate: '2027-02-08',
      daysRemaining: formatDaysRemaining('2027-02-08', fromDateIso),
      ruleKey: 'party_cooling_off_days',
      sourceNote: 'Constitution Art. 85 & Elections Act s. 32',
      completed: true,
      requiredFor: ['president', 'governor', 'senator', 'woman_rep', 'mp', 'mca'],
    },
    {
      id: 'task-finance-acct',
      title: {
        en: 'Open dedicated campaign bank account & lodge with IEBC',
        sw: 'Fungua akaunti ya kampeni na uwasilishe kwa IEBC',
      },
      category: 'finance',
      dueDate: financeDate,
      daysRemaining: formatDaysRemaining(financeDate, fromDateIso),
      ruleKey: 'finance_account_deadline',
      sourceNote: financeRule?.sourceNote ?? 'Election Campaign Financing Act',
      completed: true,
      requiredFor: ['president', 'governor', 'senator', 'woman_rep', 'mp', 'mca'],
    },
    {
      id: 'task-clearances',
      title: {
        en: 'Compile Chapter 6 clearances (EACC, KRA, HELB, DCI Good Conduct)',
        sw: 'Kamilisha vibali vya Sura ya 6 (EACC, KRA, HELB, DCI)',
      },
      category: 'clearances',
      dueDate: '2027-04-30',
      daysRemaining: formatDaysRemaining('2027-04-30', fromDateIso),
      ruleKey: 'degree_required',
      sourceNote: 'Leadership and Integrity Act & Elections Act s. 22',
      completed: false,
      requiredFor: ['president', 'governor', 'senator', 'woman_rep', 'mp', 'mca'],
    },
    {
      id: 'task-symbol',
      title: {
        en: 'Submit Independent symbol & notice of intent to IEBC',
        sw: 'Wasilisha alama ya mgombea huru na notisi kwa IEBC',
      },
      category: 'symbol',
      dueDate: symbolDate,
      daysRemaining: formatDaysRemaining(symbolDate, fromDateIso),
      ruleKey: 'symbol_submission_deadline',
      sourceNote: symbolRule?.sourceNote ?? 'IEBC 2027 Calendar',
      completed: false,
      requiredFor: ['president', 'governor', 'senator', 'woman_rep', 'mp', 'mca'],
    },
    {
      id: 'task-signatures',
      title: {
        en: `Collect & verify ${supporterCount.toLocaleString('en-KE')} supporter signatures`,
        sw: `Kusanya na thibitisha sahihi ${supporterCount.toLocaleString('en-KE')} za wafuasi`,
      },
      category: 'signatures',
      dueDate: '2027-05-25',
      daysRemaining: formatDaysRemaining('2027-05-25', fromDateIso),
      ruleKey: 'supporters_required',
      sourceNote: supporterRule?.sourceNote ?? 'Elections (General) Regulations',
      completed: false,
      requiredFor: ['president', 'governor', 'senator', 'woman_rep', 'mp', 'mca'],
    },
    {
      id: 'task-nomination-pack',
      title: {
        en: 'Present Nomination Pack & statutory fee to Returning Officer',
        sw: 'Wasilisha Hati za Uteuzi na ada kwa Afisa Msimamizi',
      },
      category: 'filing',
      dueDate: disputeDate,
      daysRemaining: formatDaysRemaining(disputeDate, fromDateIso),
      ruleKey: 'dispute_lodge_deadline',
      sourceNote: disputeRule?.sourceNote ?? 'IEBC Nomination Schedule',
      completed: false,
      requiredFor: ['president', 'governor', 'senator', 'woman_rep', 'mp', 'mca'],
    },
    {
      id: 'task-election-day',
      title: {
        en: 'Deploy accredited polling station agents for Election Day',
        sw: 'Tuma mawakala walioidhinishwa vituoni siku ya Uchaguzi',
      },
      category: 'filing',
      dueDate: electionDate,
      daysRemaining: formatDaysRemaining(electionDate, fromDateIso),
      ruleKey: 'election_day',
      sourceNote: electionRule?.sourceNote ?? 'Constitution of Kenya 2010',
      completed: false,
      requiredFor: ['president', 'governor', 'senator', 'woman_rep', 'mp', 'mca'],
    },
  ];
}

export interface EligibilityInput {
  office: SeatLevel;
  isKenyanCitizen: boolean;
  isRegisteredVoter: boolean;
  hasDegree: boolean;
  partyMemberWithin90Days: boolean;
  isPublicOfficerNotResigned: boolean;
}

export interface EligibilityResult {
  eligible: boolean;
  blockers: string[];
  warnings: string[];
  citations: string[];
}

export function evaluateEligibility(input: EligibilityInput): EligibilityResult {
  const blockers: string[] = [];
  const warnings: string[] = [];
  const citations: string[] = ['Constitution of Kenya Art. 85 (Independent Candidates)'];

  if (!input.isKenyanCitizen) {
    blockers.push('Must be a Kenyan citizen holding no dual-citizenship conflict for the office.');
  }
  if (!input.isRegisteredVoter) {
    blockers.push('Must be a registered voter in the IEBC register.');
  }
  if (input.partyMemberWithin90Days) {
    blockers.push('Must not have been a member of any political party for at least 3 months (90 days) prior to nomination.');
    citations.push('Constitution Art. 85(a) & Elections Act s. 32');
  }
  if (input.isPublicOfficerNotResigned) {
    blockers.push('Public officers must resign at least 6 months before the general election.');
    citations.push('Elections Act s. 43(5)');
  }

  const degreeRule = resolveRuleValue(PUBLISHED_RULES, input.office, 'degree_required');
  if (degreeRule?.value === true) {
    citations.push(degreeRule.sourceNote);
    if (!input.hasDegree) {
      blockers.push(`A recognised university degree is statutorily required for ${input.office.toUpperCase()}.`);
    }
  } else if (!input.hasDegree) {
    warnings.push('No degree required under current judicial/statutory review for this office, but Chapter 6 & literacy checks still apply [VERIFY].');
  }

  return {
    eligible: blockers.length === 0,
    blockers,
    warnings,
    citations,
  };
}
