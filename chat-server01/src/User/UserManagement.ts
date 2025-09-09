import type WebSocket from "ws";
import type { connectionId, UserId } from "../type.js";
import { uuid } from "../utils.js";
import { UserSession } from "./UserSession.js";

export class UserManagement {
    private byConn = new Map<connectionId, UserSession>();
    private byUserId = new Map<UserId, Set<connectionId>>();
    
    addSession(userId: UserId,socket: WebSocket ){
        const id = uuid();
        (socket as any).connectionId = id;
        const session = new UserSession(id, userId, socket);
        console.log("session:- ", session.isAlive);
        this.byConn.set(id, session);
        if(!this.byUserId.has(userId)) this.byUserId.set(userId, new Set());
        this.byUserId.get(userId)!.add(id);
        return;
        // console.log("message coming from the index file:- ", userId, socket);
        // console.log("message coming from the index file:- ", this.byUserId);
        // console.log("message coming from the index file:- ", this.byConn);
    }

    removeSession(connectionId: connectionId){
        console.log("Removing Session:- ", connectionId);
        const ses = this.byConn.get(connectionId);
        if(!ses) return;
        this.byConn.delete(connectionId);
        const set = this.byUserId.get(ses.userId);
        if(set){
             set.delete(connectionId);
             if (set.size == 0) this.byUserId.delete(ses.userId);
        }
        console.log("After removal - user map:", this.byUserId);
        console.log("After removal - conn map:", this.byConn);
    }

    getSession(connectionId: connectionId){
        return this.byConn.get(connectionId) ?? null;
    }

    getSessionByUser(userId: UserId): UserSession[] {
        console.log("Looking up sessions for userId:", JSON.stringify(userId));
    console.log("Available userIds in map:", [...this.byUserId.keys()].map(k => JSON.stringify(k)));

        const ids = this.byUserId.get(userId);
        if(!ids) return [];
        return [...ids].map(id => this.byConn.get(id)!).filter(Boolean);
   }

   isOnline(userId: UserId){
    return this.byUserId.get(userId) ?? null;
   }

   onlineCount(){
    return this.byConn.size;
   }

   getFullUserMap(){
    return this.byUserId;
   }

   getFullConnectionMap(){
    return this.byConn;
   }

   sendToUser(userId: UserId, payload: unknown){
    for (const s of this.getSessionByUser(userId)) s.send(payload);
   }
    
   allSession(): Iterable<UserSession>{
    return this.byConn.values();
   }
}