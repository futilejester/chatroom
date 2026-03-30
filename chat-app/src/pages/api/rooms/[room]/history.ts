import type { APIRoute } from 'astro';
import { getRoom, getMessages } from '../../../../lib/db.js';
import { renderMessage, renderLoadMore } from '../../../../lib/render.js';

export const GET: APIRoute = async ({ params, request, cookies }) => {
  const roomId = params.room!;
  const nickname = cookies.get('nickname')?.value;
  if (!nickname) return new Response('Unauthorized', { status: 401 });

  const room = await getRoom(roomId);
  if (!room) return new Response('Not found', { status: 404 });

  const url = new URL(request.url);
  const before = parseInt(url.searchParams.get('before') ?? '', 10);
  if (!before || isNaN(before)) return new Response('Invalid before', { status: 400 });

  const messages = (await getMessages(roomId, 20, before)).reverse();
  let html = '';
  if (messages.length === 20) html += renderLoadMore(messages[0].id, roomId);
  html += messages.map((m) => renderMessage(m)).join('');

  return new Response(html, { headers: { 'Content-Type': 'text/html' } });
};
