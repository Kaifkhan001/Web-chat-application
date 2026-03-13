import WebSocket, { WebSocketServer } from 'ws';
import { singletonMethod } from './User/UserManagerSingleton.js';
import type { UserManagement } from './User/UserManagement.js';

const wss = new WebSocketServer({ port: 8080 });
const session: UserManagement = singletonMethod.getInstance();

wss.on('connection', (socket) => {
  socket.on('error', (err) => {
    console.error("Socket error:", err);
  });

  socket.on('close', () => {
    // Clean up the session when a socket disconnects
    const connId = (socket as WebSocket & { connectionId?: string }).connectionId;
    if (connId) {
      session.removeSession(connId);
      console.log("Session removed on disconnect:", connId);
    }
  });

  socket.on('message', (data: string) => {
    let msg: any;
    try {
      msg = JSON.parse(data.toString());
    } catch {
      console.error("Failed to parse message:", data);
      return;
    }

    console.log("Received message:", msg.type);

    if (msg.type === 'CREATE_USER') {
      // Avoid duplicate sessions for the same user
      if (session.getSessionByUser(msg.userId).length > 0) return;
      session.addSession(msg.userId, socket);
      console.log("User session created for:", msg.userId);

    } else if (msg.type === 'dm') {
      const targets = session.getSessionByUser(msg.userId);
      if (targets.length === 0) {
        console.log("Target user not online:", msg.userId);
        return;
      }
      targets.forEach((user) => {
        user.send(JSON.stringify(msg.payload));
      });

    } else if (msg.type === 'isAlive') {
      const isOnline = session.isOnline(msg.payload.contactId);
      const owners = session.getSessionByUser(msg.payload.ownerId);
      owners.forEach((user) => {
        user.send(JSON.stringify(isOnline));
      });

    } else if (msg.type === 'CLEAR_SESSION') {
      const connId = (socket as WebSocket & { connectionId?: string }).connectionId;
      if (connId) session.removeSession(connId);

    } else {
      console.log("Unknown message type:", msg.type);
    }
  });
});

console.log("WebSocket server running on ws://localhost:8080");
