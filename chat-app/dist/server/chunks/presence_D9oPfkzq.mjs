import { b as broadcastToRoom } from './emitter_X5UOS0L3.mjs';

const roomConnections = /* @__PURE__ */ new Map();
const typingTimeouts = /* @__PURE__ */ new Map();
function joinRoom(roomId, nickname) {
  if (!roomConnections.has(roomId)) roomConnections.set(roomId, /* @__PURE__ */ new Map());
  const room = roomConnections.get(roomId);
  const prev = room.get(nickname) ?? 0;
  room.set(nickname, prev + 1);
  return prev === 0;
}
function leaveRoom(roomId, nickname) {
  const room = roomConnections.get(roomId);
  if (!room) return false;
  const count = room.get(nickname) ?? 0;
  if (count <= 1) {
    room.delete(nickname);
    return true;
  }
  room.set(nickname, count - 1);
  return false;
}
function getRoomUsers(roomId) {
  return Array.from(roomConnections.get(roomId)?.keys() ?? []).sort();
}
function setTyping(roomId, nickname) {
  if (!typingTimeouts.has(roomId)) typingTimeouts.set(roomId, /* @__PURE__ */ new Map());
  const room = typingTimeouts.get(roomId);
  if (room.has(nickname)) clearTimeout(room.get(nickname));
  room.set(nickname, setTimeout(() => {
    room.delete(nickname);
    broadcastTyping(roomId);
  }, 3e3));
  broadcastTyping(roomId);
}
function broadcastTyping(roomId) {
  const users = Array.from(typingTimeouts.get(roomId)?.keys() ?? []);
  broadcastToRoom(roomId, "typing", renderTypingHtml(users));
}
const D = "display:inline-block;width:5px;height:5px;border-radius:50%;background:#6366f1;animation:tdot 1.2s ease-in-out infinite;";
function renderTypingHtml(users) {
  if (users.length === 0) return "";
  let label;
  if (users.length === 1) label = `${esc(users[0])} is typing`;
  else if (users.length === 2) label = `${esc(users[0])} and ${esc(users[1])} are typing`;
  else label = "Several people are typing";
  const dots = `<span style="display:inline-flex;align-items:center;gap:3px;margin-left:4px"><span style="${D}animation-delay:0s"></span><span style="${D}animation-delay:.2s"></span><span style="${D}animation-delay:.4s"></span></span>`;
  return `<span style="font-size:.6875rem;font-style:italic;color:#6b7280">${label}</span>${dots}`;
}
function esc(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

export { getRoomUsers as g, joinRoom as j, leaveRoom as l, setTyping as s };
