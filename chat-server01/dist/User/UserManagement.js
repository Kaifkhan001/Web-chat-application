import { uuid } from "../utils.js";
import { UserSession } from "./UserSession.js";
export class UserManagement {
    byConn = new Map();
    byUserId = new Map();
    addSession(userId, socket) {
        const id = uuid();
        socket.connectionId = id;
        const session = new UserSession(id, userId, socket);
        console.log("session:- ", session.isAlive);
        this.byConn.set(id, session);
        if (!this.byUserId.has(userId))
            this.byUserId.set(userId, new Set());
        this.byUserId.get(userId).add(id);
        return;
        // console.log("message coming from the index file:- ", userId, socket);
        // console.log("message coming from the index file:- ", this.byUserId);
        // console.log("message coming from the index file:- ", this.byConn);
    }
    removeSession(connectionId) {
        console.log("Removing Session:- ", connectionId);
        const ses = this.byConn.get(connectionId);
        if (!ses)
            return;
        this.byConn.delete(connectionId);
        const set = this.byUserId.get(ses.userId);
        if (set) {
            set.delete(connectionId);
            if (set.size == 0)
                this.byUserId.delete(ses.userId);
        }
        console.log("After removal - user map:", this.byUserId);
        console.log("After removal - conn map:", this.byConn);
    }
    getSession(connectionId) {
        return this.byConn.get(connectionId) ?? null;
    }
    getSessionByUser(userId) {
        console.log("Looking up sessions for userId:", JSON.stringify(userId));
        console.log("Available userIds in map:", [...this.byUserId.keys()].map(k => JSON.stringify(k)));
        const ids = this.byUserId.get(userId);
        if (!ids)
            return [];
        return [...ids].map(id => this.byConn.get(id)).filter(Boolean);
    }
    isOnline(userId) {
        return this.byUserId.get(userId) ?? null;
    }
    onlineCount() {
        return this.byConn.size;
    }
    getFullUserMap() {
        return this.byUserId;
    }
    getFullConnectionMap() {
        return this.byConn;
    }
    sendToUser(userId, payload) {
        for (const s of this.getSessionByUser(userId))
            s.send(payload);
    }
    allSession() {
        return this.byConn.values();
    }
}
//# sourceMappingURL=UserManagement.js.map