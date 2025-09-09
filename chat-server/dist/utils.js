import { randomUUID } from "crypto";
export const uuid = () => randomUUID();
export function safeSend(ws, payload) {
    if (ws.readyState === ws.OPEN) {
        ws.send(JSON.stringify(payload));
    }
}
export function safeParse(raw) {
    try {
        return JSON.parse(raw);
    }
    catch {
        return null;
    }
}
export function now() { return Date.now(); }
/** Tiny per-connection rate limiter (N messages per windowMs). */
export class RateLimiter {
    max;
    windowMs;
    timestamps = [];
    constructor(max, windowMs) {
        this.max = max;
        this.windowMs = windowMs;
    }
    allow() {
        const t = now();
        this.timestamps = this.timestamps.filter(ts => t - ts < this.windowMs);
        if (this.timestamps.length >= this.max)
            return false;
        this.timestamps.push(t);
        return true;
    }
}
//# sourceMappingURL=utils.js.map