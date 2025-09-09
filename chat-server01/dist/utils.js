import { randomUUID } from "crypto";
export function safeSend(socket, payload) {
    console.log(socket.readyState);
    if (socket.readyState == socket.OPEN) {
        socket.send(JSON.stringify(payload));
    }
}
export const uuid = () => {
    return randomUUID();
};
//# sourceMappingURL=utils.js.map