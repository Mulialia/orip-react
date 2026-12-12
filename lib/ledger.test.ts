import test from 'node:test';
import assert from 'node:assert/strict';
import {
  canApproveExpense,
  canJoinConstellation,
  checkDonorEligibility,
  checkMandateGuard,
  isValidHakiPointAction,
  validateLedgerTransaction,
} from './ledger';

test('validateLedgerTransaction accepts balanced legs and rejects unbalanced legs', () => {
  const balanced = validateLedgerTransaction([
    { debitKes: 25000, creditKes: 0 },
    { debitKes: 0, creditKes: 25000 },
  ]);
  assert.equal(balanced.valid, true);
  assert.equal(balanced.totalDebit, 25000);

  const unbalanced = validateLedgerTransaction([
    { debitKes: 25000, creditKes: 0 },
    { debitKes: 0, creditKes: 20000 },
  ]);
  assert.equal(unbalanced.valid, false);
});

test('canApproveExpense enforces requester !== approver', () => {
  assert.equal(canApproveExpense('Mary Wanjiku', 'Mary Wanjiku'), false);
  assert.equal(canApproveExpense('Mary Wanjiku', 'James Kamau'), true);
});

test('checkDonorEligibility blocks foreign/state corporations and caps anonymous gifts', () => {
  assert.equal(checkDonorEligibility(10000, 'foreign_entity').allowed, false);
  assert.equal(checkDonorEligibility(10000, 'anonymous').allowed, false);
  assert.equal(checkDonorEligibility(2500, 'anonymous').allowed, true);
  assert.equal(checkDonorEligibility(150000, 'kenyan_citizen').kycRequired, true);
});

test('canJoinConstellation prevents two rivals in the same seat & area from joining', () => {
  const existing = [
    { seat: 'mp' as const, area: 'Langata' },
    { seat: 'mca' as const, area: 'South C' },
  ];
  assert.equal(canJoinConstellation(existing, 'mca', 'South C').allowed, false);
  assert.equal(canJoinConstellation(existing, 'mca', 'Nairobi West').allowed, true);
});

test('isValidHakiPointAction enforces the Incentive Firewall whitelist', () => {
  assert.equal(isValidHakiPointAction('verify_project'), true);
  assert.equal(isValidHakiPointAction('attend_baraza'), true);
  assert.equal(isValidHakiPointAction('pledge_candidate'), false);
  assert.equal(isValidHakiPointAction('vote_for_candidate'), false);
});

test('checkMandateGuard flags out-of-mandate promises', () => {
  assert.equal(checkMandateGuard('governor', 'national').inMandate, false);
  assert.equal(checkMandateGuard('governor', 'county').inMandate, true);
});
