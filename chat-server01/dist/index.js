import WebSocket, { WebSocketServer } from 'ws';
import { singletonMethod } from './User/UserManagerSingleton.js';
const wss = new WebSocketServer({ port: 8080 });
let session = singletonMethod.getInstance();
wss.on('connection', function connection(socket) {
    socket.on('error', () => {
        console.log("Error happened in the connection:- ", socket);
        console.error;
    });
    socket.on("close", () => {
        console.log("CLosing the socket :- ", socket);
    });
    socket.on('message', function message(data) {
        const msg = JSON.parse(data);
        console.log("message info:- ", msg);
        if (msg.type == "CREATE_USER") {
            if (session.getSessionByUser(msg.userId).length != 0)
                return;
            session.addSession(msg.userId, socket);
            console.log("Connection created:-  ", msg);
            console.log("The whole user map:- ", session.getFullUserMap());
            console.log("The whole connection map length:- ", Array.from(session.getFullConnectionMap()).length);
        }
        else if (msg.payload == "get") {
            console.log("Full User map:- ", session.getFullUserMap());
            console.log("Full connection map:- ", Array.from(session.getFullConnectionMap()).length);
        }
        else if (msg.type == "dm") {
            console.log("Message came from the frontend:- ", msg);
            const users = session.getSessionByUser(msg.userId);
            console.log(session.getFullUserMap());
            console.log(Array.from(session.getFullConnectionMap()).length);
            console.log("User dets from the connection, userId", users);
            users.map(user => {
                console.log("User state before sending the message:- ", user.socket.readyState);
                user.send(JSON.stringify(msg.payload));
            });
        }
        else if (msg.type == "isAlive") {
            const res = session.isOnline(msg.payload.contactId);
            const users = session.getSessionByUser(msg.payload.ownerId);
            users.map((user) => {
                user.send(JSON.stringify(res));
            });
        }
        else if (msg.type == "CLEAR_SESSION") {
            console.log("Needed to remove the sesesion from the userid:- ", msg.userId);
            console.log("does it exist:- ", socket.connectionId);
            session.removeSession(socket.connectionId);
        }
        else {
            console.log("mes got in the else block of the code");
            console.log("The info about the message is :- ", msg);
            return;
        }
    });
    socket.onclose = () => {
    };
});
//# sourceMappingURL=index.js.map