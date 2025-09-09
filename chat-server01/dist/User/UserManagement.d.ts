import type WebSocket from "ws";
import type { connectionId, UserId } from "../type.js";
import { UserSession } from "./UserSession.js";
export declare class UserManagement {
    private byConn;
    private byUserId;
    addSession(userId: UserId, socket: WebSocket): void;
    removeSession(connectionId: connectionId): void;
    getSession(connectionId: connectionId): UserSession | null;
    getSessionByUser(userId: UserId): UserSession[];
    isOnline(userId: UserId): Set<string> | null;
    onlineCount(): number;
    getFullUserMap(): Map<string, Set<string>>;
    getFullConnectionMap(): Map<string, UserSession>;
    sendToUser(userId: UserId, payload: unknown): void;
    allSession(): Iterable<UserSession>;
}
//# sourceMappingURL=UserManagement.d.ts.map