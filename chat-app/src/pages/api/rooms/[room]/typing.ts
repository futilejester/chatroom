import type { APIRoute } from 'astro';
import { setTyping } from '../../../../lib/presence.js';

export const POST: APIRoute = async ({ params, cookies }) => {
  const roomId = params.room!;
  const nickname = cookies.get('nickname')?.value;

  if (!nickname) return new Response('Unauthorized', { status: 401 });

  setTyping(roomId, nickname);

  return new Response(null, { status: 200 });
};
