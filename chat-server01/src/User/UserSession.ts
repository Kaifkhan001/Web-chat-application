import type { connectionId, UserId } from "../type.js";
import { safeSend } from "../utils.js";
import WebSocket from "ws";

export class UserSession {
    readonly id: connectionId;
    readonly userId: UserId;
    readonly socket: WebSocket;
    isAlive: boolean = true;
    constructor(id: connectionId, userId: UserId, socket : WebSocket){
        this.id = id;
        this.userId = userId;
        this.socket = socket;

        socket.on("pong", () => { this.isAlive = true });
    }
send(payload: unknown){
        console.log("Sending message to user:- ", payload);
        console.log("is the server open:- ", this.socket.readyState);
      safeSend(this.socket, payload);
    }

    close(code?: number, reason?: string){
        try { this.socket.close(code, reason)} catch {}
    }
    
}