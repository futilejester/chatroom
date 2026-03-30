import type { APIRoute } from 'astro';
import { getRoom, saveMessage } from '../../../../lib/db.js';
import { broadcastToRoom } from '../../../../lib/emitter.js';
import { renderMessage } from '../../../../lib/render.js';

export const POST: APIRoute = async ({ params, request, cookies }) => {
  const roomId = params.room!;
  const nickname = cookies.get('nickname')?.value;
  if (!nickname) return new Response('Unauthorized', { status: 401 });

  const room = await getRoom(roomId);
  if (!room) return new Response('Not found', { status: 404 });

  const form = await request.formData();
  const content = form.get('content')?.toString().trim() ?? '';
  if (!content || content.length > 1000) return new Response('Invalid message', { status: 400 });

  const msg = await saveMessage(roomId, nickname, content);
  // SSE broadcasts to everyone in the room, including the sender
  broadcastToRoom(roomId, 'message', renderMessage(msg));

  return new Response(null, { status: 200 });
};
