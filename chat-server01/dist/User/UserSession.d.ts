import type { connectionId, UserId } from "../type.js";
import WebSocket from "ws";
export declare class UserSession {
    readonly id: connectionId;
    readonly userId: UserId;
    readonly socket: WebSocket;
    isAlive: boolean;
    constructor(id: connectionId, userId: UserId, socket: WebSocket);
    send(payload: unknown): void;
    close(code?: number, reason?: string): void;
}
//# sourceMappingURL=UserSession.d.ts.map