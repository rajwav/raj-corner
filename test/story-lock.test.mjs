import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  LOCKED_MEDIA_BY_SLUG,
  LOCKED_STORY_MEDIA,
  LOCKED_STORY_SLUGS,
  consumeStoryViewToken,
  consumeVaultRevealToken,
  createStoryMediaToken,
  createStoryViewToken,
  createVaultHandoffToken,
  createVaultRevealToken,
  isPasswordProtectedSlug,
  isStoryLockedForEntry,
  isStoryMediaLocked,
  isVaultHandoffValid,
  verifyStoryPassword,
  verifyVaultUnhidePassword,
} from '../src/lib/storyLock.ts';

describe('Two-Tier Banamudra Stealth & Auto-Lock System', () => {
  it('1. Protects exact 3 Banamudra entries & leaves unrelated entries open', () => {
    assert.strictEqual(LOCKED_STORY_SLUGS.size, 3);
    assert.strictEqual(isPasswordProtectedSlug('banamudra-sahoo'), true);
    assert.strictEqual(isPasswordProtectedSlug('the-last-midsem-and-the-conversation-we-didnt-have'), true);
    assert.strictEqual(isPasswordProtectedSlug('the-treat-before-the-last-exam'), true);

    assert.strictEqual(isPasswordProtectedSlug('the-day-we-faced-the-needle'), false);
    assert.strictEqual(isPasswordProtectedSlug('bmw-m5'), false);
  });

  it('2. Separates Master Unhide Password (UNHIDETHEM28.) from Per-Story Password (#IMBM-28)', () => {
    // Master vault password checks
    assert.strictEqual(verifyVaultUnhidePassword('UNHIDETHEM28.'), true);
    for (const badMaster of ['', 'UNHIDETHEM28', 'unhidethem28.', '#IMBM-28', 'UNHIDETHEM28. ', 'UNHIDETHEM28']) {
      assert.strictEqual(verifyVaultUnhidePassword(badMaster), false, `Master must reject "${badMaster}"`);
    }

    // Individual chapter password checks (#IMBM-28)
    assert.strictEqual(verifyStoryPassword('#IMBM-28'), true);
    for (const badStory of ['', 'IMBM-28', '#imbm-28', '#IMBM-28 ', 'UNHIDETHEM28.', '#IMBM28']) {
      assert.strictEqual(verifyStoryPassword(badStory), false, `Story lock must reject "${badStory}"`);
    }
  });

  it('3. Master reveal token (/people/, /world/life/, /hidden/) is single-use & expires quickly', () => {
    const now = 1_796_300_000_000;
    const revealToken = createVaultRevealToken(now);
    const handoffToken = createVaultHandoffToken(now);

    assert.strictEqual(consumeVaultRevealToken(null, now), false);
    assert.strictEqual(consumeVaultRevealToken(revealToken, now + 500), true);
    // Any reload/replay of same token immediately re-hides everything
    assert.strictEqual(consumeVaultRevealToken(revealToken, now + 600), false);
    // Expired reveal token rejected
    assert.strictEqual(consumeVaultRevealToken(createVaultRevealToken(now), now + 20_000), false);

    // Handoff valid for 30s so user can click a person/story into #IMBM-28 gate
    assert.strictEqual(isVaultHandoffValid(handoffToken, now + 10_000), true);
    assert.strictEqual(isVaultHandoffValid(handoffToken, now + 35_000), false);
    assert.strictEqual(isVaultHandoffValid('tampered.sig', now + 1000), false);
  });

  it('4. Unlocking ONE story opens ONLY that one story & consumes immediately on view (auto-lock)', () => {
    const now = 1_796_300_000_000;
    const viewToken = createStoryViewToken('banamudra-sahoo', now);

    assert.strictEqual(isStoryLockedForEntry('the-treat-before-the-last-exam', viewToken, now + 500), true);
    assert.strictEqual(isStoryLockedForEntry('the-last-midsem-and-the-conversation-we-didnt-have', viewToken, now + 500), true);
    assert.strictEqual(consumeStoryViewToken('the-treat-before-the-last-exam', viewToken, now + 500), false);

    assert.strictEqual(consumeStoryViewToken('banamudra-sahoo', viewToken, now + 500), true);
    assert.strictEqual(consumeStoryViewToken('banamudra-sahoo', viewToken, now + 600), false);

    const unused = createStoryViewToken('the-last-midsem-and-the-conversation-we-didnt-have', now);
    assert.strictEqual(consumeStoryViewToken('the-last-midsem-and-the-conversation-we-didnt-have', unused, now + 20_000), false);
  });

  it('5. Media tokens are scoped strictly to ONE slug & short-lived (20s)', () => {
    const now = 1_796_300_000_000;
    for (const mediaPath of LOCKED_STORY_MEDIA) {
      assert.strictEqual(isStoryMediaLocked(mediaPath, null, now), true);
    }

    const treatMediaToken = createStoryMediaToken('the-treat-before-the-last-exam', now);
    for (const m of LOCKED_MEDIA_BY_SLUG['the-treat-before-the-last-exam']) {
      assert.strictEqual(isStoryMediaLocked(m, treatMediaToken, now + 1000), false);
    }
    for (const m of LOCKED_MEDIA_BY_SLUG['banamudra-sahoo']) {
      assert.strictEqual(isStoryMediaLocked(m, treatMediaToken, now + 1000), true);
    }
    for (const m of LOCKED_MEDIA_BY_SLUG['the-treat-before-the-last-exam']) {
      assert.strictEqual(isStoryMediaLocked(m, treatMediaToken, now + 25_000), true);
    }
  });
});
