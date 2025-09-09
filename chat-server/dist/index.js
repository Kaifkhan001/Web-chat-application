import { WebSocketServer, WebSocket } from "ws";
import { safeParse, safeSend, uuid, RateLimiter } from './utils.js';
import { UserManager } from "./user/userManager.js";
import { GroupManager } from "./group/GroupManager.js";
import { UserSession } from "./user/userSession.js";
import { UserSingleton } from "./user/userSingleton.js";
const PORT = Number(process.env.PORT || 8080);
const HEARTBEAT_MS = 30_000;
const RATE_MAX = 10; // max 10 messages
const RATE_WINDOW = 3_000; // per 3 seconds
const users = UserSingleton.getInstance();
const groups = new GroupManager();
const wss = new WebSocketServer({ port: PORT });
console.log(`[ws] listening on :${PORT}`);
wss.on("connection", (socket, req) => {
    // 🔐 Minimal demo auth: userId from query (?userId=abc)
    // const url = new URL(req.url ?? "/", "http://localhost");
    // const userId = (url.searchParams.get("userId") || "").trim() as UserId;
    if (!socket) {
        return;
    }
    let session;
    // if (!userId) {
    //   safeSend(socket, <ServerToClient>{ type: "error", code: "unauthorized", message: "userId required" });
    //   socket.close(4001, "unauthorized");
    //   return;
    // }
    // const session = users.addSession(userId, socket);
    // const limiter = new RateLimiter(RATE_MAX, RATE_WINDOW);
    // 👋 greet client
    // session.send(<ServerToClient>{ type: "hello", connectionId: session.id, userId });
    // socket.on("message", (raw: WebSocket.RawData) => {
    //   if (!limiter.allow()) {
    //     session.send(<ServerToClient>{ type: "error", code: "rate_limit", message: "Too many messages" });
    //     return;
    //   }
    //   const msg = safeParse<ClientToServer>(String(raw));
    //   if (!msg || typeof msg !== "object" || !("type" in msg)) {
    //     session.send(<ServerToClient>{ type: "error", code: "bad_request", message: "Invalid JSON" });
    //     return;
    //   }
    //   handleMessage(session.userId, session.id, msg);
    console.log("New client connected");
    // console.log("Socket info:- ", socket.);
    socket.on("message", (data) => {
        const msg = JSON.parse(String(data));
        wss.clients.forEach((client) => {
            if (client.readyState === client.OPEN && socket !== client) {
                client.send(msg.toString());
            }
        });
        console.log("Message from the hoppscotch:- ", msg);
        console.log("Message come from the frontend:- ", msg.type);
        if (msg.type === "CREATE_USER") {
            const { userId } = msg.payload;
            session = users.addSession(userId, socket);
            console.log("User created successfully in the ws server", session);
        }
    });
    socket.on("close", () => {
        users.removeSession(session.id);
    });
    socket.on("error", () => {
        users.removeSession(session?.id);
    });
});
/** Heartbeat to drop dead connections */
setInterval(() => {
    for (const s of users.allSessions()) {
        if (!s.isAlive) {
            try {
                s.socket.terminate();
            }
            catch { }
            users.removeSession(s.id);
            continue;
        }
        s.isAlive = false;
        try {
            s.socket.ping();
        }
        catch { }
    }
}, HEARTBEAT_MS);
// ----------------- routing -----------------
function handleMessage(userId, connectionId, msg) {
    switch (msg.type) {
        case "whoami": {
            users.getSession(connectionId)?.send({ type: "hello", connectionId, userId });
            break;
        }
        case "list_groups": {
            const s = users.getSession(connectionId);
            if (!s)
                return;
            s.send({ type: "groups", groups: [...s.groups] });
            break;
        }
        case "join_group": {
            const g = groups.ensure(msg.groupId);
            g.addUser(userId);
            users.getSession(connectionId)?.groups.add(msg.groupId);
            users.getSession(connectionId)?.send({ type: "joined_group", groupId: msg.groupId });
            break;
        }
        case "leave_group": {
            const g = groups.get(msg.groupId);
            if (g)
                g.removeUser(userId);
            users.getSession(connectionId)?.groups.delete(msg.groupId);
            users.getSession(connectionId)?.send({ type: "left_group", groupId: msg.groupId });
            break;
        }
        case "group_message": {
            const g = groups.get(msg.groupId);
            if (!g || !g.has(userId)) {
                users.getSession(connectionId)?.send({ type: "error", code: "not_in_group", message: "Join the group first" });
                return;
            }
            const payload = {
                type: "group_message",
                groupId: msg.groupId,
                fromUserId: userId,
                text: String(msg.text ?? ""),
                ts: Date.now(),
            };
            g.broadcast(users, payload /* skip sender? */, undefined);
            break;
        }
        case "dm": {
            const payload = {
                type: "dm",
                fromUserId: userId,
                text: String(msg.text ?? ""),
                ts: Date.now(),
            };
            users.sendToUser(msg.toUserId, payload);
            break;
        }
        default: {
            users.getSession(connectionId)?.send({ type: "error", code: "unknown_type", message: msg.type });
            break;
        }
    }
}
//# sourceMappingURL=index.js.map