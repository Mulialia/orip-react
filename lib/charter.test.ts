import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeDeterministicHash,
  formatPrivacyCount,
  normalizeKenyaPhone,
  validateSignatureCapture,
} from './charter';

test('computeDeterministicHash produces stable 64-char hex strings', () => {
  const a = computeDeterministicHash('Mary Wanjiku|v1|2026-12-11');
  const b = computeDeterministicHash('Mary Wanjiku|v1|2026-12-11');
  assert.equal(a, b);
  assert.equal(a.length, 64);
});

test('normalizeKenyaPhone standardizes 07xx and 01xx numbers to +254', () => {
  assert.deepEqual(normalizeKenyaPhone('0712 345 678'), {
    valid: true,
    normalized: '+254712345678',
  });
  assert.deepEqual(normalizeKenyaPhone('+254110223344'), {
    valid: true,
    normalized: '+254110223344',
  });
  assert.equal(normalizeKenyaPhone('12345').valid, false);
});

test('formatPrivacyCount suppresses counts between 1 and 4', () => {
  assert.equal(formatPrivacyCount(0), '0');
  assert.equal(formatPrivacyCount(1), 'Fewer than 5');
  assert.equal(formatPrivacyCount(4), 'Fewer than 5');
  assert.equal(formatPrivacyCount(4, 'sw'), 'Chini ya 5');
  assert.equal(formatPrivacyCount(5), '5');
});

test('validateSignatureCapture blocks duplicate ID numbers and preserves masked IDs', () => {
  const first = validateSignatureCapture([], 'John Kamau', '29481722', 'uuid-1');
  assert.equal(first.valid, true);
  assert.equal(first.maskedId, '*****722');

  const existing = [
    {
      clientUuid: 'uuid-1',
      supporterName: 'John Kamau',
      nationalIdMasked: first.maskedId!,
      nationalIdHash: first.idHash!,
      pollingStation: 'Starehe Primary',
      wardName: 'Nairobi South',
      capturedAt: '2026-12-11T10:00:00Z',
      syncStatus: 'queued_offline' as const,
    },
  ];

  const dup = validateSignatureCapture(existing, 'John Kamau', '29481722', 'uuid-2');
  assert.equal(dup.valid, false);
  assert.ok(dup.error?.includes('Duplicate ID'));
});
