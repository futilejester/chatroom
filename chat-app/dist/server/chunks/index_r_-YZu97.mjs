import { c as createComponent } from './astro-component_CjzWoRG8.mjs';
import 'piccolore';
import { L as renderTemplate, a1 as addAttribute, F as Fragment, aZ as renderHead, aX as unescapeHTML } from './sequence_Kia1REg7.mjs';
import { r as renderComponent } from './server_DzctFjPs.mjs';
import { b as getRooms } from './db_BjW0khdS.mjs';
import { t as toggleButtonCss, a as themeVars, b as antiFlashScript, c as toggleButtonHtml } from './theme_Che94EHG.mjs';

var __freeze = Object.freeze;
var __defProp = Object.defineProperty;
var __template = (cooked, raw) => __freeze(__defProp(cooked, "raw", { value: __freeze(cooked.slice()) }));
var _a;
const $$Index = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$props, $$slots);
  Astro2.self = $$Index;
  const nickname = Astro2.cookies.get("nickname")?.value;
  if (!nickname) return Astro2.redirect("/");
  const rooms = await getRooms();
  return renderTemplate(_a || (_a = __template(['<html lang="en" data-astro-cid-kstcxzcg> <head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>ChatRoom — Rooms</title><script src="/js/htmx.js" defer><\/script><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&family=DM+Sans:wght@300;400;500;600&display=swap" rel="stylesheet"><script>', "<\/script><style>", "</style><style>", "</style>", "</head> <body data-astro-cid-kstcxzcg> ", ' <div class="wrap" data-astro-cid-kstcxzcg> <header data-astro-cid-kstcxzcg> <div class="logo" data-astro-cid-kstcxzcg>chat<span data-astro-cid-kstcxzcg>_</span>room</div> <div class="nick" data-astro-cid-kstcxzcg>', '</div> </header> <div class="section-title" data-astro-cid-kstcxzcg>Rooms</div> <div class="room-list" data-astro-cid-kstcxzcg> ', " ", ' </div> <div class="create-card" data-astro-cid-kstcxzcg> <div class="create-title" data-astro-cid-kstcxzcg>+ Create a room</div> <form hx-post="/api/rooms" hx-swap="none" class="create-row" data-astro-cid-kstcxzcg> <input class="create-input" name="name" type="text" placeholder="Room name…" maxlength="32" autocomplete="off" required data-astro-cid-kstcxzcg> <button type="submit" class="create-btn" data-astro-cid-kstcxzcg>Create</button> </form> </div> </div> </body></html>'])), unescapeHTML(antiFlashScript), unescapeHTML(themeVars), unescapeHTML(toggleButtonCss), renderHead(), renderComponent($$result, "Fragment", Fragment, {}, { "default": async ($$result2) => renderTemplate`${unescapeHTML(toggleButtonHtml)}` }), nickname, rooms.length === 0 && renderTemplate`<div class="empty" data-astro-cid-kstcxzcg>No rooms yet. Create one below.</div>`, rooms.map((room) => renderTemplate`<a${addAttribute(`/rooms/${room.id}`, "href")} class="room-link" data-astro-cid-kstcxzcg> <span class="room-hash" data-astro-cid-kstcxzcg>#</span> <span class="room-name" data-astro-cid-kstcxzcg>${room.name}</span> <span class="room-id" data-astro-cid-kstcxzcg>${room.id}</span> </a>`));
}, "/Users/benn/Projects/AI Bootcamp/Week 4/chat-app/src/pages/rooms/index.astro", void 0);

const $$file = "/Users/benn/Projects/AI Bootcamp/Week 4/chat-app/src/pages/rooms/index.astro";
const $$url = "/rooms";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Index,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
