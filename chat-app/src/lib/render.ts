import type { Message } from './db.js';

// Deterministic color per nickname
const PALETTE = [
  '#60a5fa', // blue-400
  '#34d399', // emerald-400
  '#f472b6', // pink-400
  '#fb923c', // orange-400
  '#a78bfa', // violet-400
  '#38bdf8', // sky-400
  '#facc15', // yellow-400
  '#4ade80', // green-400
];

const colorCache = new Map<string, string>();

export function nicknameColor(nickname: string): string {
  if (!colorCache.has(nickname)) {
    const hash = [...nickname].reduce((a, c) => a + c.charCodeAt(0), 0);
    colorCache.set(nickname, PALETTE[hash % PALETTE.length]);
  }
  return colorCache.get(nickname)!;
}

export function renderMessage(msg: Message): string {
  const time = new Date(msg.created_at * 1000).toLocaleTimeString('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
  });

  if (msg.type === 'system') {
    return `<div class="sys-msg" data-msg-id="${msg.id}">${esc(msg.content)}</div>`;
  }

  const color = nicknameColor(msg.nickname);
  // Linkify @mentions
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

export function renderPresenceHtml(users: string[]): string {
  if (users.length === 0) {
    return '<span class="no-users">Empty room</span>';
  }
  return users
    .map(
      (u) =>
        `<div class="user-row"><span class="user-dot"></span><span class="user-name" style="color:${nicknameColor(u)}">${esc(u)}</span></div>`
    )
    .join('');
}

export function renderLoadMore(oldestId: number, roomId: string): string {
  return `<div id="load-more"
  hx-get="/api/rooms/${roomId}/history?before=${oldestId}"
  hx-trigger="intersect once"
  hx-swap="outerHTML"
  class="load-more">↑ Load earlier messages</div>`;
}

export function esc(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
