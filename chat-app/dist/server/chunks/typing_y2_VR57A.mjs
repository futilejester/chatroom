import { s as setTyping } from './presence_D9oPfkzq.mjs';

const POST = async ({ params, cookies }) => {
  const roomId = params.room;
  const nickname = cookies.get("nickname")?.value;
  if (!nickname) return new Response("Unauthorized", { status: 401 });
  setTyping(roomId, nickname);
  return new Response(null, { status: 200 });
};

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  POST
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
