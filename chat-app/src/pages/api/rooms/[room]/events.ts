import type { APIRoute } from 'astro';
import { getRoom, saveMessage } from '../../../../lib/db.js';
import { subscribe, broadcastToRoom } from '../../../../lib/emitter.js';
import { joinRoom, leaveRoom, getRoomUsers } from '../../../../lib/presence.js';
import { renderMessage, renderPresenceHtml } from '../../../../lib/render.js';

export const GET: APIRoute = async ({ params, request, cookies }) => {
  const roomId = params.room!;
  const nickname = cookies.get('nickname')?.value;
  if (!nickname) return new Response('Unauthorized', { status: 401 });

  const room = await getRoom(roomId);
  if (!room) return new Response('Not found', { status: 404 });

  const encoder = new TextEncoder();

  const stream = new ReadableStream({
    async start(controller) {
      let closed = false;

      const send = (event: string, data: string): void => {
        if (closed) return;
        try {
          const line = data.replace(/\r?\n/g, ' ');
          controller.enqueue(encoder.encode(`event: ${event}\ndata: ${line}\n\n`));
        } catch {
          cleanup();
        }
      };

      const unsubMessage  = subscribe(roomId, 'message',  (html) => send('message', html));
      const unsubPresence = subscribe(roomId, 'presence', (html) => send('presence', html));
      const unsubTyping   = subscribe(roomId, 'typing',   (html) => send('typing', html));

      const isNew = joinRoom(roomId, nickname);
      if (isNew) {
        const msg = await saveMessage(roomId, 'system', `${nickname} joined`, 'system');
        broadcastToRoom(roomId, 'message', renderMessage(msg));
      }
      broadcastToRoom(roomId, 'presence', renderPresenceHtml(getRoomUsers(roomId)));

      // Send an initial comment to flush headers immediately
      controller.enqueue(encoder.encode(': connected\n\n'));

      const keepalive = setInterval(() => {
        if (closed) { clearInterval(keepalive); return; }
        try { controller.enqueue(encoder.encode(': ping\n\n')); }
        catch { clearInterval(keepalive); cleanup(); }
      }, 15_000);

      async function cleanup() {
        if (closed) return;
        closed = true;
        clearInterval(keepalive);
        unsubMessage(); unsubPresence(); unsubTyping();

        const didLeave = leaveRoom(roomId, nickname!);
        if (didLeave) {
          const msg = await saveMessage(roomId, 'system', `${nickname} left`, 'system');
          broadcastToRoom(roomId, 'message',  renderMessage(msg));
          broadcastToRoom(roomId, 'presence', renderPresenceHtml(getRoomUsers(roomId)));
        }
        try { controller.close(); } catch { /* already closed */ }
      }

      request.signal.addEventListener('abort', cleanup);
    },
  });

  return new Response(stream, {
    headers: {
      'Content-Type':       'text/event-stream',
      'Cache-Control':      'no-cache, no-transform',
      'Connection':         'keep-alive',
      'Transfer-Encoding':  'chunked',
      'X-Accel-Buffering':  'no',
    },
  });
};
