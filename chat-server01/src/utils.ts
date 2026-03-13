import { randomUUID } from "crypto";
import type WebSocket from "ws";

export function safeSend(socket: WebSocket, payload: string){
  console.log(socket.readyState);
  if(socket.readyState == socket.OPEN){
    socket.send(payload);
  }
}

export const uuid = () => {
  return randomUUID();
}