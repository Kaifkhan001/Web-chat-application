let socket: WebSocket | null = null;
let retryTimeout: ReturnType<typeof setTimeout> | null = null;

export const createWebSocket = (userId: string | undefined): Promise<WebSocket> => {
  return new Promise((resolve, reject) => {
    if (!userId) {
      reject(new Error("No userId provided"));
      return;
    }

    const connect = () => {
      socket = new WebSocket("ws://localhost:8080");

      socket.onopen = () => {
        console.log("WebSocket connected");
        socket?.send(JSON.stringify({ type: "CREATE_USER", userId }));
        resolve(socket!);
      };

      socket.onclose = () => {
        console.log("WebSocket closed, retrying in 1.5s...");
        retryTimeout = setTimeout(connect, 1500);
      };

      socket.onerror = (err) => {
        console.error("WebSocket error:", err);
      };
    };

    connect();
  });
};

export const closeConnection = () => {
  if (retryTimeout) {
    clearTimeout(retryTimeout);
    retryTimeout = null;
  }
  if (socket) {
    // Nullify onclose BEFORE closing so the retry loop doesn't re-trigger
    socket.onclose = null;
    socket.close(1000);
    socket = null;
  }
};
