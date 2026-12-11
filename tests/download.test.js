import { test } from 'node:test';
import assert from 'node:assert/strict';
import { handle, APP_STORE_URL } from '../functions/cloister/download.js';

test('redirects to the Mac App Store listing', () => {
  const res = handle();
  assert.equal(res.status, 302);
  assert.equal(res.headers.get('Location'), APP_STORE_URL);
  assert.match(APP_STORE_URL, /^https:\/\/apps\.apple\.com\/app\/id\d+$/);
});
