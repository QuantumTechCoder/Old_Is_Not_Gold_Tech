import { describe, it, beforeEach } from 'node:test';
import assert from 'node:assert/strict';

// Mock browser globals for Node test runner
function setupBrowserMocks() {
  const store = new Map();
  let cookieJar = new Map();

  globalThis.localStorage = {
    getItem: (k) => (store.has(k) ? store.get(k) : null),
    setItem: (k, v) => store.set(k, String(v)),
    removeItem: (k) => store.delete(k),
    clear: () => store.clear(),
  };

  Object.defineProperty(globalThis, 'document', {
    configurable: true,
    value: {
      get cookie() {
        return Array.from(cookieJar.entries())
          .map(([k, v]) => `${k}=${v}`)
          .join('; ');
      },
      set cookie(str) {
        const [pair] = str.split(';');
        const idx = pair.indexOf('=');
        if (idx > 0) {
          cookieJar.set(pair.slice(0, idx).trim(), pair.slice(idx + 1).trim());
        }
      },
    },
  });

  globalThis.window = {
    dispatchEvent: () => true,
  };
  globalThis.CustomEvent = class CustomEvent {
    constructor(type) {
      this.type = type;
    }
  };

  return { store, cookieJar };
}

describe('@oing/shared-creds storage', async () => {
  let mocks;
  let mod;

  beforeEach(async () => {
    mocks = setupBrowserMocks();
    mod = await import('../dist/storage.js');
  });

  it('generates readable, memorable credentials', () => {
    const c = mod.generateReadableCreds();
    assert.match(c.username, /^[a-z]+_[a-z]+_\d{2}$/);
    assert.match(c.email, /^[a-z]+\.[a-z]+\d{2}@oldmail\.lol$/);
    assert.match(c.password, /^[A-Z][a-z]+[A-Z][a-z]+!\d{2}$/);
  });

  it('persists creds to both localStorage and cookies and self-heals if localStorage is cleared', () => {
    const first = mod.getCreds();
    assert.ok(mocks.store.has('oing_creds_v1'));
    assert.ok(mocks.cookieJar.has('oing_creds_v1'));

    // Simulate localStorage cleared while cookie remains
    mocks.store.clear();
    const restored = mod.getCreds();
    assert.equal(restored.username, first.username);
    assert.equal(restored.email, first.email);
    assert.ok(mocks.store.has('oing_creds_v1'));
  });

  it('pushes OTP emails into inbox and marks them read', () => {
    mod.getCreds();
    const sent = mod.pushEmail({
      from: 'noreply@auth99.lol',
      fromName: 'SecureAuth99',
      subject: 'Your verification code',
      body: 'Here is your OTP.',
      otpCode: '482910',
    });

    const inbox = mod.getInbox();
    assert.equal(inbox[0].id, sent.id);
    assert.equal(inbox[0].read, false);
    assert.equal(inbox[0].otpCode, '482910');

    mod.markEmailRead(sent.id);
    const updated = mod.getInbox();
    assert.equal(updated[0].read, true);
  });
});
