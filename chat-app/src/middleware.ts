import { defineMiddleware } from 'astro:middleware';

// Inject Node's raw req/res into locals so SSE endpoints can write directly
// to the socket without any response buffering.
export const onRequest = defineMiddleware(async (context, next) => {
  // @astrojs/node exposes the raw Node objects on the request symbol
  const req = (context.request as any)[Symbol.for('astro.node.req')];
  const res = (context.request as any)[Symbol.for('astro.node.res')];

  if (req) (context.locals as any).req = req;
  if (res) (context.locals as any).res = res;

  return next();
});
