import crypto from 'node:crypto';
import { getAuthSecret } from './access-control/auth';

export const STORY_VIEW_COOKIE = 'raj_story_view';
export const STORY_MEDIA_COOKIE = 'raj_story_media';
export const VAULT_REVEAL_COOKIE = 'raj_vault_reveal';
export const VAULT_HANDOFF_COOKIE = 'raj_vault_handoff';
export const STORY_LOCK_COOKIE = STORY_VIEW_COOKIE;

/**
 * Exact set of stories hidden & password-locked behind the two-tier lock:
 * - Tier 1 (Unhide listing & direct title visibility): UNHIDETHEM28.
 * - Tier 2 (Open single chapter & photos for 1 view): #IMBM-28
 */
export const LOCKED_STORY_SLUGS = new Set<string>([
  'banamudra-sahoo',
  'the-last-midsem-and-the-conversation-we-didnt-have',
  'the-treat-before-the-last-exam',
]);

export const LOCKED_MEDIA_BY_SLUG: Record<string, string[]> = {
  'banamudra-sahoo': ['/images/1788711798045-img-4314-3.jpg'],
  'the-last-midsem-and-the-conversation-we-didnt-have': [],
  'the-treat-before-the-last-exam': [
    '/uploads/1792080002000-ansika-susmita-banamudra-unready.jpg',
    '/uploads/1792080001000-half-eaten-ice-cream-biscuit.jpg',
  ],
};

export const MEDIA_OWNER_BY_PATH: Record<string, string> = Object.fromEntries(
  Object.entries(LOCKED_MEDIA_BY_SLUG).flatMap(([slug, paths]) =>
    paths.map(p => [p.toLowerCase(), slug])
  )
);

export const LOCKED_STORY_MEDIA = new Set<string>(Object.keys(MEDIA_OWNER_BY_PATH));

// SHA-256 digests so plaintext passwords are never embedded in client HTML/JS
const STORY_PASSWORD_SHA256_HEX = 'eee7c56945f558be8d8e6227e4cecc637347b588bc162948f36a1bb5bdd660bd'; // #IMBM-28
const VAULT_PASSWORD_SHA256_HEX = 'bc8af49059fb4c077347279c96052789d64528ae3f24c2da12bdcbc323c65bb3'; // UNHIDETHEM28.

const VIEW_TOKEN_TTL_MS = 15 * 1000;     // 15s single-use story view window
const MEDIA_TOKEN_TTL_MS = 20 * 1000;    // 20s short window for inline story photos
const REVEAL_TOKEN_TTL_MS = 15 * 1000;   // 15s single-use /people/ or /hidden/ list reveal window
const HANDOFF_TOKEN_TTL_MS = 30 * 1000;  // 30s handoff to enter per-entry password right after clicking from unhidden list

const consumedNonces = new Map<string, number>();

function pruneConsumedNonces(nowMs: number): void {
  if (consumedNonces.size < 250) return;
  for (const [nonce, exp] of consumedNonces.entries()) {
    if (nowMs >= exp) consumedNonces.delete(nonce);
  }
}

function getStoryLockSigningKey(): string {
  const envSecret = getAuthSecret();
  if (envSecret && envSecret !== 'dev-only-secret-do-not-use-in-production') {
    return `${envSecret}::story-lock::v3`;
  }
  return crypto
    .createHash('sha256')
    .update(`raj-corner::${VAULT_PASSWORD_SHA256_HEX}::${STORY_PASSWORD_SHA256_HEX}::v3`)
    .digest('hex');
}

function hmacSign(payloadB64: string): string {
  return crypto
    .createHmac('sha256', getStoryLockSigningKey())
    .update(payloadB64)
    .digest('base64url');
}

function sha256TimingEqual(candidate: string, expectedHex: string): boolean {
  if (typeof candidate !== 'string' || !candidate) return false;
  const candidateDigest = crypto.createHash('sha256').update(candidate, 'utf8').digest();
  const expectedDigest = Buffer.from(expectedHex, 'hex');
  if (candidateDigest.length !== expectedDigest.length) return false;
  return crypto.timingSafeEqual(candidateDigest, expectedDigest);
}

export function normalizeStorySlug(slug: string): string {
  return String(slug || '').trim().replace(/^\/+|\/+$/g, '').toLowerCase();
}

export function isPasswordProtectedSlug(slug: string): boolean {
  return LOCKED_STORY_SLUGS.has(normalizeStorySlug(slug));
}

export function verifyStoryPassword(candidate: string): boolean {
  return sha256TimingEqual(candidate, STORY_PASSWORD_SHA256_HEX);
}

export function verifyVaultUnhidePassword(candidate: string): boolean {
  return sha256TimingEqual(candidate, VAULT_PASSWORD_SHA256_HEX);
}

interface SignedPayload {
  kind: 'view' | 'media' | 'reveal' | 'handoff';
  slug?: string;
  jti: string;
  iat: number;
  exp: number;
}

function signPayload(payload: SignedPayload): string {
  const payloadB64 = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  return `${payloadB64}.${hmacSign(payloadB64)}`;
}

function verifyToken(
  token: string | null | undefined,
  expectedKind: SignedPayload['kind'],
  expectedSlug?: string,
  nowMs: number = Date.now()
): SignedPayload | null {
  if (!token || !token.includes('.')) return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [payloadB64, sig] = parts;
  if (!payloadB64 || !sig) return null;

  const expectedSig = hmacSign(payloadB64);
  const sigBuf = Buffer.from(sig, 'utf8');
  const expectedBuf = Buffer.from(expectedSig, 'utf8');
  if (sigBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(sigBuf, expectedBuf)) {
    return null;
  }

  try {
    const decoded = JSON.parse(Buffer.from(payloadB64, 'base64url').toString('utf8')) as SignedPayload;
    if (decoded?.kind !== expectedKind || !decoded.jti || typeof decoded.exp !== 'number' || nowMs >= decoded.exp) {
      return null;
    }
    if (expectedSlug !== undefined) {
      if (normalizeStorySlug(decoded.slug || '') !== normalizeStorySlug(expectedSlug)) {
        return null;
      }
    }
    return decoded;
  } catch {
    return null;
  }
}

export function createVaultRevealToken(nowMs: number = Date.now()): string {
  return signPayload({
    kind: 'reveal',
    jti: crypto.randomBytes(12).toString('base64url'),
    iat: nowMs,
    exp: nowMs + REVEAL_TOKEN_TTL_MS,
  });
}

export function createVaultHandoffToken(nowMs: number = Date.now()): string {
  return signPayload({
    kind: 'handoff',
    jti: crypto.randomBytes(12).toString('base64url'),
    iat: nowMs,
    exp: nowMs + HANDOFF_TOKEN_TTL_MS,
  });
}

export function consumeVaultRevealToken(cookieValue?: string | null, nowMs: number = Date.now()): boolean {
  const decoded = verifyToken(cookieValue, 'reveal', undefined, nowMs);
  if (!decoded) return false;
  if (consumedNonces.has(decoded.jti)) return false;
  pruneConsumedNonces(nowMs);
  consumedNonces.set(decoded.jti, decoded.exp);
  return true;
}

export function isVaultHandoffValid(cookieValue?: string | null, nowMs: number = Date.now()): boolean {
  return Boolean(verifyToken(cookieValue, 'handoff', undefined, nowMs));
}

export function createStoryViewToken(slug: string, nowMs: number = Date.now()): string {
  const cleanSlug = normalizeStorySlug(slug);
  if (!isPasswordProtectedSlug(cleanSlug)) {
    throw new Error(`Cannot create unlock token for unprotected slug: ${slug}`);
  }
  return signPayload({
    kind: 'view',
    slug: cleanSlug,
    jti: crypto.randomBytes(12).toString('base64url'),
    iat: nowMs,
    exp: nowMs + VIEW_TOKEN_TTL_MS,
  });
}

export function createStoryMediaToken(slug: string, nowMs: number = Date.now()): string {
  const cleanSlug = normalizeStorySlug(slug);
  if (!isPasswordProtectedSlug(cleanSlug)) {
    throw new Error(`Cannot create media token for unprotected slug: ${slug}`);
  }
  return signPayload({
    kind: 'media',
    slug: cleanSlug,
    jti: crypto.randomBytes(12).toString('base64url'),
    iat: nowMs,
    exp: nowMs + MEDIA_TOKEN_TTL_MS,
  });
}

export function consumeStoryViewToken(
  entryId: string,
  cookieValue?: string | null,
  nowMs: number = Date.now()
): boolean {
  if (!isPasswordProtectedSlug(entryId)) return true;
  const decoded = verifyToken(cookieValue, 'view', entryId, nowMs);
  if (!decoded) return false;
  if (consumedNonces.has(decoded.jti)) return false;
  pruneConsumedNonces(nowMs);
  consumedNonces.set(decoded.jti, decoded.exp);
  return true;
}

export function isStoryLockedForEntry(
  entryId: string,
  cookieValue?: string | null,
  nowMs: number = Date.now()
): boolean {
  if (!isPasswordProtectedSlug(entryId)) return false;
  const decoded = verifyToken(cookieValue, 'view', entryId, nowMs);
  if (!decoded) return true;
  return consumedNonces.has(decoded.jti);
}

export function isStoryMediaLocked(
  mediaPath: string,
  cookieValue?: string | null,
  nowMs: number = Date.now()
): boolean {
  const clean = `/${String(mediaPath || '').trim().replace(/^\/+/, '').toLowerCase()}`;
  const ownerSlug = MEDIA_OWNER_BY_PATH[clean];
  if (!ownerSlug) return false;
  return !verifyToken(cookieValue, 'media', ownerSlug, nowMs);
}
