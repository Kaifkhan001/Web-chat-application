    "use client";

    let socket: WebSocket | null = null;
    let retryTimeout: NodeJS.Timeout | null = null;

    export const createWebsocket = (
    userId: string,
    onMessage?: (msg: MessageEvent) => void
    ): WebSocket => {
    if (!userId) throw new Error("UserId is required");

    if (socket && (socket.readyState === WebSocket.OPEN || socket.readyState === WebSocket.CONNECTING)) {
        return socket;
    }

    const connect = () => {
        socket = new WebSocket("ws://localhost:8080");

        socket.onopen = () => {
        console.log("Connected");
        if (retryTimeout) {
            clearTimeout(retryTimeout);
            retryTimeout = null;
        }
        socket?.send(JSON.stringify({ type: "CREATE_USER", userId }));
        };

        socket.onclose = () => {
        console.warn("Disconnected, retrying...");
        socket = null;
        if(!retryTimeout){
            retryTimeout = setTimeout(connect, 2000);
        }
        };

        socket.onerror = (err) => {
        console.error("Error in connection", err);
        socket?.close();
        };

        if (onMessage) {
        socket.onmessage = onMessage;
        }
    };

    connect();
    return socket as WebSocket;
    };

    export function closeWebsocket() {
    console.log("🔌 Manually closing WebSocket");
    if (retryTimeout) {
        clearTimeout(retryTimeout);
        retryTimeout = null;
    }
    socket?.close(1000, "Intentional_close");
    socket = null;
    }
