import { EventEmitter } from 'events';

const emitter = new EventEmitter();
emitter.setMaxListeners(0); // unlimited listeners

export function broadcastToRoom(roomId: string, event: string, data: string): void {
  emitter.emit(`${roomId}::${event}`, data);
}

export function subscribe(
  roomId: string,
  event: string,
  handler: (data: string) => void
): () => void {
  const key = `${roomId}::${event}`;
  emitter.on(key, handler);
  return () => emitter.off(key, handler);
}
