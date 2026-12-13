import test from 'node:test';
import assert from 'node:assert/strict';
import {
  TEMP_ADMIN_CREDENTIALS,
  isRouteLockedInMinimalView,
  verifyAdminCredentials,
} from './admin.ts';

test('verifyAdminCredentials accepts temp admin email/password case-insensitively on email', () => {
  assert.equal(
    verifyAdminCredentials(TEMP_ADMIN_CREDENTIALS.email, TEMP_ADMIN_CREDENTIALS.password),
    true
  );
  assert.equal(
    verifyAdminCredentials('  ADMIN@INDEPENDENTS.KE ', TEMP_ADMIN_CREDENTIALS.password),
    true
  );
  assert.equal(verifyAdminCredentials(TEMP_ADMIN_CREDENTIALS.email, 'wrong-pass'), false);
  assert.equal(verifyAdminCredentials('other@example.com', TEMP_ADMIN_CREDENTIALS.password), false);
});

test('isRouteLockedInMinimalView locks i-Government, Aspirants, Portal, and Join only when enabled', () => {
  assert.equal(isRouteLockedInMinimalView('/i-government', false), false);
  assert.equal(isRouteLockedInMinimalView('/aspirants', false), false);
  assert.equal(isRouteLockedInMinimalView('/portal', false), false);
  assert.equal(isRouteLockedInMinimalView('/join', false), false);

  assert.equal(isRouteLockedInMinimalView('/i-government', true), true);
  assert.equal(isRouteLockedInMinimalView('/aspirants', true), true);
  assert.equal(isRouteLockedInMinimalView('/aspirants/james-mwangi', true), true);
  assert.equal(isRouteLockedInMinimalView('/portal', true), true);
  assert.equal(isRouteLockedInMinimalView('/portal/settings', true), true);
  assert.equal(isRouteLockedInMinimalView('/join', true), true);

  // Unlocked routes remain accessible
  assert.equal(isRouteLockedInMinimalView('/', true), false);
  assert.equal(isRouteLockedInMinimalView('/charter', true), false);
  assert.equal(isRouteLockedInMinimalView('/orip', true), false);
  assert.equal(isRouteLockedInMinimalView('/admin', true), false);
});
