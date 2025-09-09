import { safeSend } from "../utils.js";
import WebSocket from "ws";
export class UserSession {
    id;
    userId;
    socket;
    isAlive = true;
    constructor(id, userId, socket) {
        this.id = id;
        this.userId = userId;
        this.socket = socket;
        socket.on("pong", () => { this.isAlive = true; });
    }
    send(payload) {
        console.log("Sending message to user:- ", payload);
        console.log("is the server open:- ", this.socket.readyState);
        safeSend(this.socket, payload);
    }
    close(code, reason) {
        try {
            this.socket.close(code, reason);
        }
        catch { }
    }
}
//# sourceMappingURL=UserSession.js.map