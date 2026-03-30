import { c as createComponent } from './astro-component_CjzWoRG8.mjs';
import 'piccolore';
import { P as createRenderInstruction, L as renderTemplate, F as Fragment, aZ as renderHead, aX as unescapeHTML } from './sequence_Kia1REg7.mjs';
import { r as renderComponent } from './server_DzctFjPs.mjs';
import { t as toggleButtonCss, a as themeVars, b as antiFlashScript, c as toggleButtonHtml } from './theme_Che94EHG.mjs';

async function renderScript(result, id) {
  const inlined = result.inlinedScripts.get(id);
  let content = "";
  if (inlined != null) {
    if (inlined) {
      content = `<script type="module">${inlined}</script>`;
    }
  } else {
    const resolved = await result.resolve(id);
    content = `<script type="module" src="${result.userAssetsBase ? (result.base === "/" ? "" : result.base) + result.userAssetsBase : ""}${resolved}"></script>`;
  }
  return createRenderInstruction({ type: "script", id, content });
}

var __freeze = Object.freeze;
var __defProp = Object.defineProperty;
var __template = (cooked, raw) => __freeze(__defProp(cooked, "raw", { value: __freeze(cooked.slice()) }));
var _a;
const $$Index = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$props, $$slots);
  Astro2.self = $$Index;
  const nickname = Astro2.cookies.get("nickname")?.value;
  if (nickname) return Astro2.redirect("/rooms");
  return renderTemplate(_a || (_a = __template(['<html lang="en" data-astro-cid-j7pv25f6> <head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>ChatRoom</title><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&family=DM+Sans:wght@300;400;500;600&display=swap" rel="stylesheet"><script>', "<\/script><style>", "</style><style>", "</style>", "</head> <body data-astro-cid-j7pv25f6> ", ' <div class="card" data-astro-cid-j7pv25f6> <div class="dots" data-astro-cid-j7pv25f6> <div class="dot" style="background:#ef4444" data-astro-cid-j7pv25f6></div> <div class="dot" style="background:#f59e0b" data-astro-cid-j7pv25f6></div> <div class="dot" style="background:#10b981" data-astro-cid-j7pv25f6></div> </div> <div class="logo" data-astro-cid-j7pv25f6>chat<span data-astro-cid-j7pv25f6>_</span>room</div> <p class="subtitle" data-astro-cid-j7pv25f6>pick a handle. start talking.</p> <form id="form" data-astro-cid-j7pv25f6> <div class="label" data-astro-cid-j7pv25f6>Your nickname</div> <input id="input" class="input" name="nickname" type="text" placeholder="eg. alice_dev" maxlength="24" minlength="2" autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false" inputmode="text" autofocus required data-astro-cid-j7pv25f6> <p class="hint" data-astro-cid-j7pv25f6>Letters, numbers, _ and - only · 2–24 chars</p> <button type="submit" class="btn" data-astro-cid-j7pv25f6>Enter Chat →</button> <p class="debug" id="debug" data-astro-cid-j7pv25f6></p> </form> </div> ', " </body> </html>"])), unescapeHTML(antiFlashScript), unescapeHTML(themeVars), unescapeHTML(toggleButtonCss), renderHead(), renderComponent($$result, "Fragment", Fragment, {}, { "default": async ($$result2) => renderTemplate`${unescapeHTML(toggleButtonHtml)}` }), renderScript($$result, "/Users/benn/Projects/AI Bootcamp/Week 4/chat-app/src/pages/index.astro?astro&type=script&index=0&lang.ts"));
}, "/Users/benn/Projects/AI Bootcamp/Week 4/chat-app/src/pages/index.astro", void 0);

const $$file = "/Users/benn/Projects/AI Bootcamp/Week 4/chat-app/src/pages/index.astro";
const $$url = "";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Index,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
