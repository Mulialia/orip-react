import test from 'node:test';
import assert from 'node:assert/strict';
import {
  PUBLISHED_RULES,
  evaluateEligibility,
  formatDaysRemaining,
  generateComplianceRoadmap,
  resolveRuleValue,
} from './rules-engine';

test('resolveRuleValue prefers office-specific rule over general rule', () => {
  const mpSigs = resolveRuleValue(PUBLISHED_RULES, 'mp', 'supporters_required', '2026-12-11');
  assert.equal(mpSigs?.value, 1000);

  const mcaSigs = resolveRuleValue(PUBLISHED_RULES, 'mca', 'supporters_required', '2026-12-11');
  assert.equal(mcaSigs?.value, 500);

  const accountRule = resolveRuleValue(PUBLISHED_RULES, 'mca', 'finance_account_deadline', '2026-12-11');
  assert.equal(accountRule?.value, '2027-02-10');
});

test('formatDaysRemaining calculates exact days to 2027-02-10 from 2026-12-11', () => {
  assert.equal(formatDaysRemaining('2027-02-10', '2026-12-11'), 61);
});

test('generateComplianceRoadmap is deterministic and adapts supporter count per office', () => {
  const roadmapA = generateComplianceRoadmap('mp', '2026-12-11');
  const roadmapB = generateComplianceRoadmap('mp', '2026-12-11');
  assert.deepEqual(roadmapA, roadmapB);
  const sigTask = roadmapA.find((t) => t.id === 'task-signatures');
  assert.ok(sigTask?.title.en.includes('1,000'));
});

test('evaluateEligibility enforces 90-day party non-membership and governor degree requirement', () => {
  const res = evaluateEligibility({
    office: 'governor',
    isKenyanCitizen: true,
    isRegisteredVoter: true,
    hasDegree: false,
    partyMemberWithin90Days: true,
    isPublicOfficerNotResigned: false,
  });
  assert.equal(res.eligible, false);
  assert.equal(res.blockers.length, 2);

  const validMca = evaluateEligibility({
    office: 'mca',
    isKenyanCitizen: true,
    isRegisteredVoter: true,
    hasDegree: false,
    partyMemberWithin90Days: false,
    isPublicOfficerNotResigned: false,
  });
  assert.equal(validMca.eligible, true);
  assert.equal(validMca.warnings.length, 1);
});
