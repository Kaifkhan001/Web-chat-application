import { randomUUID } from "crypto";
import type WebSocket from "ws";

export function safeSend(socket: WebSocket, payload: unknown){
  console.log(socket.readyState);
  if(socket.readyState == socket.OPEN){
    socket.send(JSON.stringify(payload));
  }
}

export const uuid = () => {
  return randomUUID();
}