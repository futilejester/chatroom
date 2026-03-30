import { a5 as defineMiddleware, ae as sequence } from './chunks/sequence_Kia1REg7.mjs';
import '@astrojs/internal-helpers/path';
import 'piccolore';
import 'clsx';

const onRequest$1 = defineMiddleware(async (context, next) => {
  const req = context.request[/* @__PURE__ */ Symbol.for("astro.node.req")];
  const res = context.request[/* @__PURE__ */ Symbol.for("astro.node.res")];
  if (req) context.locals.req = req;
  if (res) context.locals.res = res;
  return next();
});

const onRequest = sequence(
	
	onRequest$1
	
);

export { onRequest };
