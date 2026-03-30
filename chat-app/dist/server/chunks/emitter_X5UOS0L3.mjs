import { EventEmitter } from 'events';

const emitter = new EventEmitter();
emitter.setMaxListeners(0);
function broadcastToRoom(roomId, event, data) {
  emitter.emit(`${roomId}::${event}`, data);
}
function subscribe(roomId, event, handler) {
  const key = `${roomId}::${event}`;
  emitter.on(key, handler);
  return () => emitter.off(key, handler);
}

export { broadcastToRoom as b, subscribe as s };
