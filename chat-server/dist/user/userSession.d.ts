import type { WebSocket } from "ws";
import type { ConnectionId, UserId } from '../type.js';
export declare class UserSession {
    readonly id: ConnectionId;
    readonly userId: UserId;
    readonly socket: WebSocket;
    isAlive: boolean;
    readonly groups: Set<string>;
    constructor(id: ConnectionId, userId: UserId, socket: WebSocket);
    send(payload: unknown): void;
    close(code?: number, reason?: string): void;
}
//# sourceMappingURL=userSession.d.ts.map