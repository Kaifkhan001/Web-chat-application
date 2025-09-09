import { uuid } from "../utils.js";
import { UserSession } from "./userSession.js";
export class UserManager {
    byConn = new Map();
    byUser = new Map();
    addSession(userId, socket) {
        const id = uuid();
        const session = new UserSession(id, userId, socket);
        this.byConn.set(id, session);
        if (!this.byUser.has(userId))
            this.byUser.set(userId, new Set());
        this.byUser.get(userId).add(id);
        return session;
    }
    removeSession(connectionId) {
        const ses = this.byConn.get(connectionId);
        if (!ses)
            return;
        this.byConn.delete(connectionId);
        const set = this.byUser.get(ses.userId);
        if (set) {
            set.delete(connectionId);
            if (set.size === 0)
                this.byUser.delete(ses.userId);
        }
    }
    getSession(connectionId) {
        return this.byConn.get(connectionId) ?? null;
    }
    getSessionsByUser(userId) {
        const ids = this.byUser.get(userId);
        if (!ids)
            return [];
        return [...ids].map(id => this.byConn.get(id)).filter(Boolean);
    }
    isOnline(userId) {
        return this.byUser.has(userId);
    }
    onlineCount() { return this.byConn.size; }
    /** Send to all sessions of a user */
    sendToUser(userId, payload) {
        for (const s of this.getSessionsByUser(userId))
            s.send(payload);
    }
    /** Iterate all sessions (e.g., for heartbeats) */
    allSessions() {
        return this.byConn.values();
    }
}
//# sourceMappingURL=userManager.js.map