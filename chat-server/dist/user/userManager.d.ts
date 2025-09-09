import type { WebSocket } from "ws";
import type { ConnectionId, UserId } from '../type.js';
import { UserSession } from "./userSession.js";
export declare class UserManager {
    private byConn;
    private byUser;
    addSession(userId: UserId, socket: WebSocket): UserSession;
    removeSession(connectionId: ConnectionId): void;
    getSession(connectionId: ConnectionId): UserSession | null;
    getSessionsByUser(userId: UserId): UserSession[];
    isOnline(userId: UserId): boolean;
    onlineCount(): number;
    /** Send to all sessions of a user */
    sendToUser(userId: UserId, payload: unknown): void;
    /** Iterate all sessions (e.g., for heartbeats) */
    allSessions(): Iterable<UserSession>;
}
//# sourceMappingURL=userManager.d.ts.map