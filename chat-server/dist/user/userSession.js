import { safeSend } from "../utils.js";
export class UserSession {
    id;
    userId;
    socket;
    isAlive = true;
    groups = new Set(); // membership cache for quick checks
    constructor(id, userId, socket) {
        this.id = id;
        this.userId = userId;
        this.socket = socket;
        socket.on("pong", () => { this.isAlive = true; });
    }
    send(payload) {
        safeSend(this.socket, payload);
    }
    close(code, reason) {
        try {
            this.socket.close(code, reason);
        }
        catch { }
    }
}
//# sourceMappingURL=userSession.js.map