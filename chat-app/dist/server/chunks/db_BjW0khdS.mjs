import { createClient } from '@libsql/client';
import { join } from 'path';

const db = createClient({
  url: `file:${join(process.cwd(), "chat.db")}`
});
let _ready = null;
function ready() {
  if (!_ready) {
    _ready = db.executeMultiple(`
        CREATE TABLE IF NOT EXISTS rooms (
          id TEXT PRIMARY KEY,
          name TEXT NOT NULL,
          created_at INTEGER DEFAULT (unixepoch())
        );
        CREATE TABLE IF NOT EXISTS messages (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          room_id TEXT NOT NULL,
          nickname TEXT NOT NULL,
          content TEXT NOT NULL,
          type TEXT NOT NULL DEFAULT 'message',
          created_at INTEGER DEFAULT (unixepoch())
        );
        INSERT OR IGNORE INTO rooms (id, name) VALUES ('lobby', 'Lobby');
      `).then(() => {
    });
  }
  return _ready;
}
function toRoom(row) {
  return { id: row.id, name: row.name, created_at: row.created_at };
}
function toMessage(row) {
  return {
    id: row.id,
    room_id: row.room_id,
    nickname: row.nickname,
    content: row.content,
    type: row.type,
    created_at: row.created_at
  };
}
async function getRooms() {
  await ready();
  const res = await db.execute("SELECT * FROM rooms ORDER BY name ASC");
  return res.rows.map((r) => toRoom(r));
}
async function getRoom(id) {
  await ready();
  const res = await db.execute({ sql: "SELECT * FROM rooms WHERE id = ?", args: [id] });
  return res.rows[0] ? toRoom(res.rows[0]) : void 0;
}
async function createRoom(id, name) {
  await ready();
  await db.execute({ sql: "INSERT OR IGNORE INTO rooms (id, name) VALUES (?, ?)", args: [id, name] });
}
async function getMessages(roomId, limit = 50, beforeId) {
  await ready();
  const res = beforeId ? await db.execute({ sql: "SELECT * FROM messages WHERE room_id = ? AND id < ? ORDER BY id DESC LIMIT ?", args: [roomId, beforeId, limit] }) : await db.execute({ sql: "SELECT * FROM messages WHERE room_id = ? ORDER BY id DESC LIMIT ?", args: [roomId, limit] });
  return res.rows.map((r) => toMessage(r));
}
async function saveMessage(roomId, nickname, content, type = "message") {
  await ready();
  const res = await db.execute({
    sql: "INSERT INTO messages (room_id, nickname, content, type) VALUES (?, ?, ?, ?)",
    args: [roomId, nickname, content, type]
  });
  return {
    id: Number(res.lastInsertRowid),
    room_id: roomId,
    nickname,
    content,
    type,
    created_at: Math.floor(Date.now() / 1e3)
  };
}

export { getMessages as a, getRooms as b, createRoom as c, getRoom as g, saveMessage as s };
