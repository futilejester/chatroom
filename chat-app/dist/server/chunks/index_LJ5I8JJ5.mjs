import { b as getRooms, c as createRoom } from './db_BjW0khdS.mjs';

const GET = async () => {
  const rooms = await getRooms();
  return new Response(JSON.stringify(rooms), {
    headers: { "Content-Type": "application/json" }
  });
};
const POST = async ({ request, cookies }) => {
  const nickname = cookies.get("nickname")?.value;
  if (!nickname) return new Response("Unauthorized", { status: 401 });
  const form = await request.formData();
  const name = form.get("name")?.toString().trim() ?? "";
  if (!name || name.length > 32) return new Response("Invalid room name", { status: 400 });
  const id = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  if (!id) return new Response("Invalid room name", { status: 400 });
  await createRoom(id, name);
  return new Response(null, {
    status: 200,
    headers: { "HX-Redirect": `/rooms/${id}` }
  });
};

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  GET,
  POST
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
