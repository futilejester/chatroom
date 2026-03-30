import { createClient } from '@libsql/client';
import { join } from 'path';

const db = createClient({
  url: `file:${join(process.cwd(), 'chat.db')}`,
});

let _ready: Promise<void> | null = null;

export function ready(): Promise<void> {
  if (!_ready) {
    _ready = db
      .executeMultiple(`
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
      `)
      .then(() => {});
  }
  return _ready;
}

export interface Room {
  id: string;
  name: string;
  created_at: number;
}

export interface Message {
  id: number;
  room_id: string;
  nickname: string;
  content: string;
  type: 'message' | 'system';
  created_at: number;
}

function toRoom(row: Record<string, unknown>): Room {
  return { id: row.id as string, name: row.name as string, created_at: row.created_at as number };
}

function toMessage(row: Record<string, unknown>): Message {
  return {
    id: row.id as number,
    room_id: row.room_id as string,
    nickname: row.nickname as string,
    content: row.content as string,
    type: row.type as 'message' | 'system',
    created_at: row.created_at as number,
  };
}

export async function getRooms(): Promise<Room[]> {
  await ready();
  const res = await db.execute('SELECT * FROM rooms ORDER BY name ASC');
  return res.rows.map(r => toRoom(r as Record<string, unknown>));
}

export async function getRoom(id: string): Promise<Room | undefined> {
  await ready();
  const res = await db.execute({ sql: 'SELECT * FROM rooms WHERE id = ?', args: [id] });
  return res.rows[0] ? toRoom(res.rows[0] as Record<string, unknown>) : undefined;
}

export async function createRoom(id: string, name: string): Promise<void> {
  await ready();
  await db.execute({ sql: 'INSERT OR IGNORE INTO rooms (id, name) VALUES (?, ?)', args: [id, name] });
}

export async function getMessages(roomId: string, limit = 50, beforeId?: number): Promise<Message[]> {
  await ready();
  const res = beforeId
    ? await db.execute({ sql: 'SELECT * FROM messages WHERE room_id = ? AND id < ? ORDER BY id DESC LIMIT ?', args: [roomId, beforeId, limit] })
    : await db.execute({ sql: 'SELECT * FROM messages WHERE room_id = ? ORDER BY id DESC LIMIT ?', args: [roomId, limit] });
  return res.rows.map(r => toMessage(r as Record<string, unknown>));
}

export async function saveMessage(roomId: string, nickname: string, content: string, type: 'message' | 'system' = 'message'): Promise<Message> {
  await ready();
  const res = await db.execute({
    sql: 'INSERT INTO messages (room_id, nickname, content, type) VALUES (?, ?, ?, ?)',
    args: [roomId, nickname, content, type],
  });
  return {
    id: Number(res.lastInsertRowid),
    room_id: roomId,
    nickname,
    content,
    type,
    created_at: Math.floor(Date.now() / 1000),
  };
}
