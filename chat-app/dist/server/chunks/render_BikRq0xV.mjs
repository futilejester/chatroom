const PALETTE = [
  "#60a5fa",
  // blue-400
  "#34d399",
  // emerald-400
  "#f472b6",
  // pink-400
  "#fb923c",
  // orange-400
  "#a78bfa",
  // violet-400
  "#38bdf8",
  // sky-400
  "#facc15",
  // yellow-400
  "#4ade80"
  // green-400
];
const colorCache = /* @__PURE__ */ new Map();
function nicknameColor(nickname) {
  if (!colorCache.has(nickname)) {
    const hash = [...nickname].reduce((a, c) => a + c.charCodeAt(0), 0);
    colorCache.set(nickname, PALETTE[hash % PALETTE.length]);
  }
  return colorCache.get(nickname);
}
function renderMessage(msg) {
  const time = new Date(msg.created_at * 1e3).toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit"
  });
  if (msg.type === "system") {
    return `<div class="sys-msg" data-msg-id="${msg.id}">${esc(msg.content)}</div>`;
  }
  const color = nicknameColor(msg.nickname);
  const content = esc(msg.content).replace(
    /@([a-zA-Z0-9_\-]+)/g,
    '<span class="mention">@$1</span>'
  );
  return `<div class="msg-row" data-msg-id="${msg.id}">
  <span class="msg-nick" style="color:${color}">${esc(msg.nickname)}</span>
  <span class="msg-content">${content}</span>
  <span class="msg-time">${time}</span>
</div>`;
}
function renderPresenceHtml(users) {
  if (users.length === 0) {
    return '<span class="no-users">Empty room</span>';
  }
  return users.map(
    (u) => `<div class="user-row"><span class="user-dot"></span><span class="user-name" style="color:${nicknameColor(u)}">${esc(u)}</span></div>`
  ).join("");
}
function renderLoadMore(oldestId, roomId) {
  return `<div id="load-more"
  hx-get="/api/rooms/${roomId}/history?before=${oldestId}"
  hx-trigger="intersect once"
  hx-swap="outerHTML"
  class="load-more">↑ Load earlier messages</div>`;
}
function esc(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

export { renderPresenceHtml as a, renderLoadMore as b, renderMessage as r };
