import type { WebSocket } from "ws";
export declare const uuid: () => `${string}-${string}-${string}-${string}-${string}`;
export declare function safeSend(ws: WebSocket, payload: unknown): void;
export declare function safeParse<T>(raw: string): T | null;
export declare function now(): number;
/** Tiny per-connection rate limiter (N messages per windowMs). */
export declare class RateLimiter {
    private max;
    private windowMs;
    private timestamps;
    constructor(max: number, windowMs: number);
    allow(): boolean;
}
//# sourceMappingURL=utils.d.ts.map