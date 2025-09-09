import type { WebSocket } from "ws";
import { randomUUID } from "crypto";

export const uuid = () => randomUUID();

export function safeSend(ws: WebSocket, payload: unknown) {
  if (ws.readyState === ws.OPEN) {
    ws.send(JSON.stringify(payload));
  }
}

export function safeParse<T>(raw: string): T | null {
  try { return JSON.parse(raw) as T; } catch { return null; }
}

export function now() { return Date.now(); }

/** Tiny per-connection rate limiter (N messages per windowMs). */
export class RateLimiter {
  private timestamps: number[] = [];
  constructor(private max: number, private windowMs: number) {}
  allow(): boolean {
    const t = now();
    this.timestamps = this.timestamps.filter(ts => t - ts < this.windowMs);
    if (this.timestamps.length >= this.max) return false;
    this.timestamps.push(t);
    return true;
  }
}
