import { g as getRoom, s as saveMessage } from './db_BjW0khdS.mjs';
import { b as broadcastToRoom } from './emitter_X5UOS0L3.mjs';
import { r as renderMessage } from './render_BikRq0xV.mjs';

const POST = async ({ params, request, cookies }) => {
  const roomId = params.room;
  const nickname = cookies.get("nickname")?.value;
  if (!nickname) return new Response("Unauthorized", { status: 401 });
  const room = await getRoom(roomId);
  if (!room) return new Response("Not found", { status: 404 });
  const form = await request.formData();
  const content = form.get("content")?.toString().trim() ?? "";
  if (!content || content.length > 1e3) return new Response("Invalid message", { status: 400 });
  const msg = await saveMessage(roomId, nickname, content);
  broadcastToRoom(roomId, "message", renderMessage(msg));
  return new Response(null, { status: 200 });
};

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  POST
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
