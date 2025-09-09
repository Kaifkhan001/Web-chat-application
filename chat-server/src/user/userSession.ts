import type { WebSocket } from "ws";
import type { ConnectionId, GroupId, UserId } from '../type.js';
import { safeSend } from "../utils.js";

export class UserSession {
  readonly id: ConnectionId;
  readonly userId: UserId;
  readonly socket: WebSocket;
  isAlive = true;
  readonly groups = new Set<GroupId>(); // membership cache for quick checks

  constructor(id: ConnectionId, userId: UserId, socket: WebSocket) {
    this.id = id;
    this.userId = userId;
    this.socket = socket;

    socket.on("pong", () => { this.isAlive = true; });
  }

  send(payload: unknown) {
    safeSend(this.socket, payload);
  }

  close(code?: number, reason?: string) {
    try { this.socket.close(code, reason); } catch {}
  }
}
