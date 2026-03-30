import type { APIRoute } from 'astro';
import { getRooms, createRoom } from '../../../lib/db.js';

export const GET: APIRoute = async () => {
  const rooms = await getRooms();
  return new Response(JSON.stringify(rooms), {
    headers: { 'Content-Type': 'application/json' },
  });
};

export const POST: APIRoute = async ({ request, cookies }) => {
  const nickname = cookies.get('nickname')?.value;
  if (!nickname) return new Response('Unauthorized', { status: 401 });

  const form = await request.formData();
  const name = form.get('name')?.toString().trim() ?? '';
  if (!name || name.length > 32) return new Response('Invalid room name', { status: 400 });

  const id = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  if (!id) return new Response('Invalid room name', { status: 400 });

  await createRoom(id, name);

  return new Response(null, {
    status: 200,
    headers: { 'HX-Redirect': `/rooms/${id}` },
  });
};
