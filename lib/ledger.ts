import type { HakiAction, LedgerEntry, SeatLevel } from './types';

export const ALLOWED_HAKI_ACTIONS: ReadonlySet<HakiAction> = new Set([
  'attend_baraza',
  'submit_memorandum',
  'verify_project',
  'register_voter',
  'complete_course',
  'join_assembly',
  'vote_budget',
  'report_project',
]);

/**
 * Incentive Firewall (Spec §6.9 H7):
 * Rewards are issued ONLY for non-partisan civic actions, never for pledging,
 * following, or supporting any candidate.
 */
export function isValidHakiPointAction(action: string): action is HakiAction {
  return ALLOWED_HAKI_ACTIONS.has(action as HakiAction);
}

/**
 * Double-entry ledger invariant (Spec §5.5 & §6.5 Q4):
 * Every transaction's debits must equal credits, each leg must have exactly one
 * non-zero side (debit XOR credit > 0).
 */
export function validateLedgerTransaction(
  legs: Array<Pick<LedgerEntry, 'debitKes' | 'creditKes'>>
): { valid: boolean; totalDebit: number; totalCredit: number; error?: string } {
  if (legs.length < 2) {
    return {
      valid: false,
      totalDebit: 0,
      totalCredit: 0,
      error: 'A double-entry transaction requires at least two legs.',
    };
  }

  let totalDebit = 0;
  let totalCredit = 0;

  for (const leg of legs) {
    if (leg.debitKes < 0 || leg.creditKes < 0) {
      return {
        valid: false,
        totalDebit,
        totalCredit,
        error: 'Ledger amounts cannot be negative.',
      };
    }
    const hasDebit = leg.debitKes > 0;
    const hasCredit = leg.creditKes > 0;
    if (hasDebit === hasCredit) {
      return {
        valid: false,
        totalDebit,
        totalCredit,
        error: 'Each ledger entry must have either a positive debit or a positive credit, not both or neither.',
      };
    }
    totalDebit += leg.debitKes;
    totalCredit += leg.creditKes;
  }

  const diff = Math.abs(totalDebit - totalCredit);
  if (diff > 0.001) {
    return {
      valid: false,
      totalDebit,
      totalCredit,
      error: `Unbalanced transaction: debits (${totalDebit}) do not equal credits (${totalCredit}).`,
    };
  }

  return { valid: true, totalDebit, totalCredit };
}

/**
 * Dual-control expense guard (Spec §5.5 expenses table):
 * check (approved_by is distinct from requested_by)
 */
export function canApproveExpense(requestedBy: string, approvedBy: string): boolean {
  if (!requestedBy.trim() || !approvedBy.trim()) return false;
  return requestedBy.trim().toLowerCase() !== approvedBy.trim().toLowerCase();
}

export const INDIVIDUAL_DONOR_CAP_KES = 500_000;

export function checkDonorEligibility(
  amountKes: number,
  sourceType: 'kenyan_citizen' | 'kenyan_resident' | 'foreign_entity' | 'state_corporation' | 'anonymous'
): { allowed: boolean; kycRequired: boolean; reason?: string } {
  if (amountKes <= 0) {
    return { allowed: false, kycRequired: false, reason: 'Contribution amount must be positive.' };
  }
  if (sourceType === 'foreign_entity' || sourceType === 'state_corporation') {
    return {
      allowed: false,
      kycRequired: true,
      reason: 'Contributions from foreign governments/entities or state corporations are prohibited under Kenya campaign finance rules [VERIFY].',
    };
  }
  if (sourceType === 'anonymous' && amountKes > 5000) {
    return {
      allowed: false,
      kycRequired: true,
      reason: 'Anonymous gifts above KES 5,000 require donor identification and KYC.',
    };
  }
  if (amountKes > INDIVIDUAL_DONOR_CAP_KES) {
    return {
      allowed: false,
      kycRequired: true,
      reason: `Single contribution exceeds indicative KES ${INDIVIDUAL_DONOR_CAP_KES.toLocaleString('en-KE')} cap without special disclosure.`,
    };
  }
  return {
    allowed: true,
    kycRequired: amountKes >= 100_000,
  };
}

/**
 * Constellation membership guard (Spec §5.5 & §6.8 G1):
 * Two campaigns contesting the exact same seat & electoral area cannot both be
 * active members of one resource-sharing Constellation.
 */
export function canJoinConstellation(
  existingMembers: Array<{ seat: SeatLevel; area: string }>,
  candidateSeat: SeatLevel,
  candidateArea: string
): { allowed: boolean; reason?: string } {
  const normalizedArea = candidateArea.trim().toLowerCase();
  const conflict = existingMembers.find(
    (m) => m.seat === candidateSeat && m.area.trim().toLowerCase() === normalizedArea
  );
  if (conflict) {
    return {
      allowed: false,
      reason: `Conflict guard: another campaign contesting ${candidateSeat.toUpperCase()} in ${candidateArea} is already an active member of this Constellation.`,
    };
  }
  return { allowed: true };
}

/**
 * Mandate Guard (Spec §6.6 E4):
 * Flags promises whose constitutional function level does not match the office's
 * Fourth Schedule / legislative powers.
 */
export function checkMandateGuard(
  office: SeatLevel,
  functionLevel: 'national' | 'county' | 'constituency'
): { inMandate: boolean; note: string } {
  if (office === 'governor' || office === 'mca') {
    if (functionLevel === 'county') {
      return { inMandate: true, note: 'Aligned with County Government Fourth Schedule Part 2 functions.' };
    }
    return {
      inMandate: false,
      note: `Out-of-mandate notice: ${office.toUpperCase()} executes devolved County functions; ${functionLevel} matters require intergovernmental coordination.`,
    };
  }

  if (office === 'mp') {
    if (functionLevel === 'national' || functionLevel === 'constituency') {
      return { inMandate: true, note: 'Aligned with National Assembly legislative, oversight, and NG-CDF oversight roles.' };
    }
    return {
      inMandate: false,
      note: 'Out-of-mandate notice: County service delivery falls under the County Executive and County Assembly.',
    };
  }

  if (office === 'senator' || office === 'woman_rep') {
    if (functionLevel === 'national' || functionLevel === 'county') {
      return { inMandate: true, note: 'Aligned with Senate/Woman Rep legislative oversight and county protection mandate.' };
    }
    return { inMandate: true, note: 'Permitted under parliamentary oversight.' };
  }

  return { inMandate: true, note: 'Aligned with National Executive mandate.' };
}
