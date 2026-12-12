export type Language = 'en' | 'sw';
export type ThemePreference = 'system' | 'light' | 'dark';

export type SeatLevel =
  | 'president'
  | 'governor'
  | 'senator'
  | 'woman_rep'
  | 'mp'
  | 'mca';

export type IdentityLevel = 'L0' | 'L1' | 'L2' | 'L3';
export type RegisterStatus = 'aspirant' | 'candidate' | 'elected' | 'former' | 'withdrawn';
export type VerificationStatus = 'pending' | 'in_review' | 'approved' | 'rejected' | 'revoked';

export interface BilingualText {
  en: string;
  sw: string;
}

export interface County {
  id: number;
  name: string;
  slug: string;
  memberCount: number;
  verifiedIndependents: number;
  representativeName: string;
  representativeRole: string;
}

export interface Constituency {
  id: number;
  countyId: number;
  name: string;
}

export interface Ward {
  id: number;
  constituencyId: number;
  name: string;
  pollingStations: string[];
}

export interface ConsentState {
  dataProcessing: boolean;
  communications: boolean;
  publicListing: boolean;
  sharePledgesWithCampaign: boolean;
}

export interface MemberProfile {
  id: string;
  displayName: string;
  fullName: string;
  phone: string;
  preferredLang: Language;
  category: 'citizen' | 'aspirant' | 'leader' | 'ally' | 'institution';
  identityLevel: IdentityLevel;
  countyId: number;
  constituencyId: number;
  wardId: number;
  seatSought?: SeatLevel;
  partyLeftOn?: string;
  consents: ConsentState;
  charterSignedHash?: string;
  hakiPoints: number;
}

export interface ManifestoItem {
  id: string;
  title: BilingualText;
  description: BilingualText;
  functionLevel: 'national' | 'county' | 'constituency';
  constitutionalRef: string;
  budgetLine: string;
  estimatedCostKes: number;
  inMandate: boolean;
  status: 'not_started' | 'in_progress' | 'delivered';
}

export interface Aspirant {
  id: string;
  slug: string;
  name: string;
  seat: SeatLevel;
  seatLabel: BilingualText;
  countyId: number;
  countyName: string;
  constituencyName?: string;
  wardName?: string;
  tagline: BilingualText;
  bio: BilingualText;
  status: RegisterStatus;
  verifiedIndependent: boolean;
  charterSigned: boolean;
  nonPartyDeclaredOn: string;
  symbolName: string;
  imageKey: 'james' | 'amina' | 'peter' | 'rally' | 'skyline';
  followersCount: number;
  totalRaisedKes: number;
  totalSpentKes: number;
  manifesto: ManifestoItem[];
  events: CivicEvent[];
}

export interface CivicEvent {
  id: string;
  title: BilingualText;
  kind: 'town_hall' | 'rally' | 'training' | 'ceremony' | 'debate';
  startsAt: string;
  endsAt: string;
  venue: string;
  countyName: string;
  capacity: number;
  rsvpCount: number;
  isLivestream?: boolean;
  livestreamUrl?: string;
}

export interface CharterSection {
  code: string;
  heading: string;
  text: string;
  bullets?: string[];
}

export interface CharterArticle {
  position: number;
  code: string;
  title: BilingualText;
  intro?: BilingualText;
  body: BilingualText;
  sections?: CharterSection[];
  commitments: { code: string; text: BilingualText; appliesTo: string[] }[];
}

export interface CharterSignatory {
  id: string;
  name: string;
  orgName?: string;
  capacity: 'leader' | 'aspirant' | 'citizen' | 'organisation';
  countyName: string;
  seat?: SeatLevel;
  constituencyOrWard?: string;
  symbolName?: string;
  contact?: string;
  witnessName?: string;
  signedAt: string;
  signatureHash: string;
  isPublic: boolean;
  withdrawnAt?: string;
  version: number;
}

export interface RuleRecord {
  id: string;
  office: SeatLevel | null;
  key: string;
  label: BilingualText;
  value: string | number | boolean;
  displayValue: BilingualText;
  sourceUrl: string;
  sourceNote: string;
  effectiveFrom: string;
  effectiveTo?: string;
  status: 'draft' | 'legal_review' | 'published' | 'retired';
  verifiedAt: string;
}

export interface ComplianceTask {
  id: string;
  title: BilingualText;
  category: 'clearances' | 'signatures' | 'symbol' | 'finance' | 'filing';
  dueDate: string;
  daysRemaining: number;
  ruleKey: string;
  sourceNote: string;
  completed: boolean;
  requiredFor: SeatLevel[];
}

export interface ClearanceItem {
  id: string;
  agency: string;
  title: BilingualText;
  status: 'not_started' | 'submitted' | 'cleared' | 'flagged';
  expiresOn?: string;
  referenceCode?: string;
}

export interface SignatureCapture {
  clientUuid: string;
  supporterName: string;
  nationalIdMasked: string;
  nationalIdHash: string;
  pollingStation: string;
  wardName: string;
  capturedAt: string;
  syncStatus: 'queued_offline' | 'synced';
}

export interface LedgerEntry {
  id: string;
  txnId: string;
  account: 'cash_bank' | 'donations' | 'in_kind_donations' | 'expenses';
  debitKes: number;
  creditKes: number;
  description: string;
  category: string;
  requestedBy: string;
  approvedBy?: string;
  channel?: 'mpesa' | 'bank' | 'in_kind' | 'chama' | 'diaspora';
  postedAt: string;
}

export interface ChallengeReport {
  id: string;
  category: string;
  seat?: SeatLevel;
  countyName: string;
  description: string;
  severity: 1 | 2 | 3 | 4 | 5;
  anonymous: boolean;
  status: 'new' | 'triaged' | 'documented' | 'escalated';
  createdAt: string;
}

export interface VerificationQueueItem {
  id: string;
  applicantName: string;
  seat: SeatLevel;
  countyName: string;
  kind: 'voter_registration' | 'party_non_membership' | 'integrity_declaration' | 'funding_disclosure';
  status: VerificationStatus;
  submittedAt: string;
  slaTargetDays: number;
}

export interface ForumThread {
  id: string;
  spaceName: string;
  spaceScope: 'ward' | 'constituency' | 'county' | 'national';
  title: string;
  authorName: string;
  authorVerifiedLeader?: boolean;
  body: string;
  replies: {
    id: string;
    authorName: string;
    isOfficialResponse?: boolean;
    body: string;
    createdAt: string;
  }[];
  reactionsCount: number;
  reportCount: number;
  hiddenByModeration: boolean;
  createdAt: string;
}

export interface PolicyClause {
  id: string;
  clauseNumber: string;
  title: BilingualText;
  text: BilingualText;
  supportCount: number;
  opposeCount: number;
  amendCount: number;
  userStance?: 'support' | 'oppose' | 'amend';
  comments: { id: string; author: string; ward: string; text: string }[];
}

export interface PolicyDocument {
  id: string;
  kind: 'bill' | 'budget' | 'policy';
  title: BilingualText;
  jurisdiction: string;
  closesAt: string;
  aiSummaryReviewedBy: string;
  aiSummary: BilingualText;
  clauses: PolicyClause[];
}

export interface PetitionItem {
  id: string;
  title: string;
  request: string;
  target: string;
  countyName: string;
  threshold: number;
  signatureCount: number;
  status: 'open' | 'delivered' | 'responded';
  signedByUser?: boolean;
  deadline: string;
}

export interface FeedbackCase {
  caseNo: string;
  category: string;
  wardName: string;
  body: string;
  status: 'open' | 'in_review' | 'responded' | 'resolved';
  slaDueAt: string;
  officialResponse?: string;
  createdAt: string;
}

export interface LibraryItem {
  id: string;
  kind: 'document' | 'dataset' | 'notice';
  title: BilingualText;
  jurisdiction: string;
  sourceLabel: string;
  retrievedAt: string;
  summary: BilingualText;
  tags: string[];
}

export interface QAQuestion {
  id: string;
  leaderName: string;
  wardName: string;
  question: string;
  authorName: string;
  upvotes: number;
  upvotedByUser?: boolean;
  answer?: string;
  answeredAt?: string;
  createdAt: string;
}

export interface Constellation {
  id: string;
  name: string;
  kind: 'vertical' | 'horizontal' | 'thematic';
  countyName: string;
  charterSigned: boolean;
  members: {
    campaignId: string;
    candidateName: string;
    seat: SeatLevel;
    area: string;
  }[];
  sharedResources: {
    id: string;
    kind: 'agent' | 'equipment' | 'vehicle' | 'volunteer_pool' | 'legal_retainer';
    description: string;
    ownerCampaign: string;
    fairValueKes: number;
    bookedBy?: string;
    status: 'available' | 'allocated' | 'settled';
  }[];
}

export interface NeedsItem {
  id: string;
  campaignName: string;
  candidateSlug: string;
  kind: 'money' | 'in_kind' | 'skills' | 'time';
  title: string;
  quantity: string;
  wardName: string;
  neededBy: string;
  status: 'open' | 'pledged' | 'fulfilled';
}

export interface ProjectWatchItem {
  id: string;
  title: string;
  wardName: string;
  budgetKes: number;
  reportedStatus: 'stalled' | 'ongoing' | 'complete';
  verificationsCount: number;
  verifiedByUser?: boolean;
}

export interface BudgetOption {
  id: string;
  title: BilingualText;
  costKes: number;
  votes: number;
}

export type HakiAction =
  | 'attend_baraza'
  | 'submit_memorandum'
  | 'verify_project'
  | 'register_voter'
  | 'complete_course'
  | 'join_assembly'
  | 'vote_budget'
  | 'report_project';

export interface HakiPointEntry {
  id: string;
  action: HakiAction;
  label: string;
  points: number;
  refId: string;
  createdAt: string;
}
