import type { APIRoute } from 'astro';
import {
  STORY_MEDIA_COOKIE,
  STORY_VIEW_COOKIE,
  VAULT_HANDOFF_COOKIE,
  VAULT_REVEAL_COOKIE,
  createStoryViewToken,
  createVaultHandoffToken,
  createVaultRevealToken,
  isPasswordProtectedSlug,
  normalizeStorySlug,
  verifyStoryPassword,
  verifyVaultUnhidePassword,
} from '../../lib/storyLock';

export const prerender = false;

function sanitizeRedirect(raw: string): string {
  const candidate = String(raw || '').trim();
  if (candidate.startsWith('/') && !candidate.startsWith('//')) {
    return candidate.split('?')[0] || '/';
  }
  return '/';
}

function slugFromRedirect(redirectPath: string): string {
  const m = redirectPath.match(/^\/entry\/([^/?#]+)/i);
  return m ? normalizeStorySlug(m[1]) : '';
}

function clearAllLockCookies(cookies: Parameters<APIRoute>[0]['cookies']): void {
  cookies.delete(STORY_VIEW_COOKIE, { path: '/' });
  cookies.delete(STORY_MEDIA_COOKIE, { path: '/' });
  cookies.delete(VAULT_REVEAL_COOKIE, { path: '/' });
  cookies.delete(VAULT_HANDOFF_COOKIE, { path: '/' });
}

export const POST: APIRoute = async ({ request, cookies, redirect }) => {
  const contentType = request.headers.get('content-type') || '';
  const isJson = contentType.includes('application/json');

  let action = 'unlock';
  let password = '';
  let redirectTarget = '/';
  let targetSlug = '';

  if (isJson) {
    try {
      const body = await request.json();
      action = String(body?.action || 'unlock');
      password = typeof body?.password === 'string' ? body.password : '';
      redirectTarget = sanitizeRedirect(String(body?.redirect || '/'));
      targetSlug = normalizeStorySlug(String(body?.slug || slugFromRedirect(redirectTarget)));
    } catch {
      return new Response(JSON.stringify({ ok: false, error: 'Invalid JSON payload.' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }
  } else {
    const fd = await request.formData();
    action = String(fd.get('action') || 'unlock');
    const rawPw = fd.get('password');
    password = typeof rawPw === 'string' ? rawPw : '';
    redirectTarget = sanitizeRedirect(String(fd.get('redirect') || '/'));
    targetSlug = normalizeStorySlug(String(fd.get('slug') || slugFromRedirect(redirectTarget)));
  }

  // Wipe EVERY tier cleanly on manual lock, tab switch beacon, or hide
  if (action === 'lock' || action === 'hide') {
    clearAllLockCookies(cookies);
    if (isJson) {
      return new Response(JSON.stringify({ ok: true, unlocked: false, revealed: false }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    }
    return redirect(redirectTarget, 303);
  }

  // Clear only per-story tokens while keeping optional brief handoff if only locking chapter
  if (action === 'lock_story') {
    cookies.delete(STORY_VIEW_COOKIE, { path: '/' });
    cookies.delete(STORY_MEDIA_COOKIE, { path: '/' });
    cookies.delete(VAULT_REVEAL_COOKIE, { path: '/' });
    cookies.delete(VAULT_HANDOFF_COOKIE, { path: '/' });
    if (isJson) {
      return new Response(JSON.stringify({ ok: true, unlocked: false }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    }
    return redirect(redirectTarget, 303);
  }

  // TIER 1: Main unhide password (UNHIDETHEM28.) — unhides listing in /people/, /hidden/, /world/life/ OR reveals direct entry gate
  if (action === 'reveal') {
    if (!verifyVaultUnhidePassword(password)) {
      clearAllLockCookies(cookies);
      if (isJson) {
        return new Response(JSON.stringify({ ok: false, error: 'Incorrect master password. Hidden entries remain concealed.' }), {
          status: 401,
          headers: { 'Content-Type': 'application/json' },
        });
      }
      return redirect(`${redirectTarget}?hidden=invalid`, 303);
    }

    const revealToken = createVaultRevealToken();
    const handoffToken = createVaultHandoffToken();
    cookies.set(VAULT_REVEAL_COOKIE, revealToken, {
      path: '/',
      httpOnly: true,
      sameSite: 'lax',
      secure: import.meta.env.PROD,
    });
    cookies.set(VAULT_HANDOFF_COOKIE, handoffToken, {
      path: '/',
      httpOnly: true,
      sameSite: 'lax',
      secure: import.meta.env.PROD,
    });
    cookies.delete(STORY_VIEW_COOKIE, { path: '/' });
    cookies.delete(STORY_MEDIA_COOKIE, { path: '/' });

    if (isJson) {
      return new Response(JSON.stringify({ ok: true, revealed: true }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    }
    return redirect(redirectTarget, 303);
  }

  // TIER 2: Per-story file password (#IMBM-28) — opens ONLY the requested slug for one single view
  if (!isPasswordProtectedSlug(targetSlug)) {
    return new Response(JSON.stringify({ ok: false, error: 'Target story not recognized.' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  if (!verifyStoryPassword(password)) {
    cookies.delete(STORY_VIEW_COOKIE, { path: '/' });
    cookies.delete(STORY_MEDIA_COOKIE, { path: '/' });
    if (isJson) {
      return new Response(JSON.stringify({ ok: false, error: 'Incorrect story password. Access remains locked.' }), {
        status: 401,
        headers: { 'Content-Type': 'application/json' },
      });
    }
    return redirect(`${redirectTarget}?locked=invalid`, 303);
  }

  const viewToken = createStoryViewToken(targetSlug);
  cookies.set(STORY_VIEW_COOKIE, viewToken, {
    path: '/',
    httpOnly: true,
    sameSite: 'lax',
    secure: import.meta.env.PROD,
  });
  cookies.delete(STORY_MEDIA_COOKIE, { path: '/' });
  cookies.delete(VAULT_REVEAL_COOKIE, { path: '/' });
  cookies.delete(VAULT_HANDOFF_COOKIE, { path: '/' });

  if (isJson) {
    return new Response(JSON.stringify({ ok: true, unlocked: true, slug: targetSlug }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  }
  return redirect(redirectTarget, 303);
};
