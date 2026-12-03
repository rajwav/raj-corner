import path from 'node:path';
import type { APIRoute } from 'astro';
import { evaluateMediaAccess, serveMediaFileResponse } from '../../lib/access-control/media';
import { STORY_MEDIA_COOKIE, isStoryMediaLocked } from '../../lib/storyLock';

export const prerender = false;

export const GET: APIRoute = async ({ params, request, locals, cookies }) => {
  const fileName = params.file || '';
  const mediaPath = '/uploads/' + fileName.replace(/^\/+/, '');

  if (isStoryMediaLocked(mediaPath, cookies.get(STORY_MEDIA_COOKIE)?.value)) {
    return new Response(JSON.stringify({
      error: 'Locked story media requires password unlock.',
    }), {
      status: 401,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const session = locals.session ?? null;
  const access = await evaluateMediaAccess(mediaPath, session);

  if (!access.allowed) {
    return new Response(JSON.stringify({ 
      error: 'Direct access to protected media is restricted. Please authenticate and request access to the corresponding entry.' 
    }), {
      status: access.status,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const fullPath = path.join(process.cwd(), 'private-media/uploads', fileName);
  return serveMediaFileResponse(fullPath, request);
};

export const HEAD: APIRoute = GET;
