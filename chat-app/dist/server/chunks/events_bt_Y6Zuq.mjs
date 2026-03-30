import { g as getRoom, s as saveMessage } from './db_BjW0khdS.mjs';
import { s as subscribe, b as broadcastToRoom } from './emitter_X5UOS0L3.mjs';
import { j as joinRoom, g as getRoomUsers, l as leaveRoom } from './presence_D9oPfkzq.mjs';
import { r as renderMessage, a as renderPresenceHtml } from './render_BikRq0xV.mjs';

const GET = async ({ params, request, cookies }) => {
  const roomId = params.room;
  const nickname = cookies.get("nickname")?.value;
  if (!nickname) return new Response("Unauthorized", { status: 401 });
  const room = await getRoom(roomId);
  if (!room) return new Response("Not found", { status: 404 });
  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    async start(controller) {
      let closed = false;
      const send = (event, data) => {
        if (closed) return;
        try {
          const line = data.replace(/\r?\n/g, " ");
          controller.enqueue(encoder.encode(`event: ${event}
data: ${line}

`));
        } catch {
          cleanup();
        }
      };
      const unsubMessage = subscribe(roomId, "message", (html) => send("message", html));
      const unsubPresence = subscribe(roomId, "presence", (html) => send("presence", html));
      const unsubTyping = subscribe(roomId, "typing", (html) => send("typing", html));
      const isNew = joinRoom(roomId, nickname);
      if (isNew) {
        const msg = await saveMessage(roomId, "system", `${nickname} joined`, "system");
        broadcastToRoom(roomId, "message", renderMessage(msg));
      }
      broadcastToRoom(roomId, "presence", renderPresenceHtml(getRoomUsers(roomId)));
      controller.enqueue(encoder.encode(": connected\n\n"));
      const keepalive = setInterval(() => {
        if (closed) {
          clearInterval(keepalive);
          return;
        }
        try {
          controller.enqueue(encoder.encode(": ping\n\n"));
        } catch {
          clearInterval(keepalive);
          cleanup();
        }
      }, 15e3);
      async function cleanup() {
        if (closed) return;
        closed = true;
        clearInterval(keepalive);
        unsubMessage();
        unsubPresence();
        unsubTyping();
        const didLeave = leaveRoom(roomId, nickname);
        if (didLeave) {
          const msg = await saveMessage(roomId, "system", `${nickname} left`, "system");
          broadcastToRoom(roomId, "message", renderMessage(msg));
          broadcastToRoom(roomId, "presence", renderPresenceHtml(getRoomUsers(roomId)));
        }
        try {
          controller.close();
        } catch {
        }
      }
      request.signal.addEventListener("abort", cleanup);
    }
  });
  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache, no-transform",
      "Connection": "keep-alive",
      "Transfer-Encoding": "chunked",
      "X-Accel-Buffering": "no"
    }
  });
};

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  GET
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
