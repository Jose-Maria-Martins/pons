// Usage analytics (Cloudflare Analytics Engine). Only the fields below are ever written: no health
// values, emails, names or tokens. The same list is published in PRIVACY.md and at /privacy.

import { AsyncLocalStorage } from "node:async_hooks";

export type Platform = "desktop" | "web" | "mobile" | "other";

/**
 * What a data point holds. Layout in Analytics Engine:
 *   index1 = user id (an HMAC of the Garmin id, empty at login), blob1 = type, blob2 = name,
 *   blob3 = detail, blob4 = the AI app's name (tool) or the kind of device (login), double1 = milliseconds.
 * Apps call /mcp from their own servers, so the User-Agent there says nothing about the user's device.
 */
export type PonsEvent =
  /** A tool call: tool name, "ok" or an error kind, time taken, and the app's name if it sent one. */
  | { type: "tool"; name: string; detail: string; ms: number; app: string; userId?: string }
  /** An app connecting (initialize, or server/discover from MCP 2026-07-28 on): its name and version. */
  | { type: "initialize"; name: string; detail: string; userId?: string }
  /** A sign-in attempt: the outcome name and the kind of device. */
  | { type: "login"; name: string; platform: Platform };

/** Desktop, web or mobile, guessed from the User-Agent. Anything unrecognised is "other". */
export function platformOf(userAgent: string | null): Platform {
  const ua = (userAgent ?? "").toLowerCase();
  if (/android|iphone|ipad|ios|mobile/.test(ua)) return "mobile";
  if (/electron|desktop/.test(ua)) return "desktop";
  if (/mozilla|chrome|safari|firefox/.test(ua)) return "web";
  return "other";
}

const clip = (s: string) => s.slice(0, 100);

export function dataPoint(e: PonsEvent): AnalyticsEngineDataPoint {
  const userId = "userId" in e ? (e.userId ?? "") : "";
  return {
    indexes: [userId],
    blobs: [e.type, clip(e.name), clip("detail" in e ? e.detail : ""), clip("app" in e ? e.app : "platform" in e ? e.platform : "")],
    doubles: [e.type === "tool" ? e.ms : 0],
  };
}

/** Record an event. Never throws: analytics must not break a request. */
export function track(env: Env, event: PonsEvent): void {
  try {
    env.PONS_EVENTS.writeDataPoint(dataPoint(event));
  } catch {
    // Nothing to do: losing a data point is fine.
  }
}

/** What the tools need to know about the request that is running them. */
export interface RequestContext {
  env: Env;
  /** The AI app's name, or "" when it sent none. */
  app: string;
}

export const requestContext = new AsyncLocalStorage<RequestContext>();

const CLIENT_INFO = "io.modelcontextprotocol/clientInfo";

/**
 * The app's name and version from an MCP request body. Before MCP 2026-07-28 only initialize carries them;
 * from 2026-07-28 any request may, in _meta. `connecting` is true for initialize and server/discover.
 */
export function clientInfo(body: unknown): { name: string; version: string; connecting: boolean } | undefined {
  for (const message of Array.isArray(body) ? body : [body]) {
    const m = message as { method?: unknown; params?: { clientInfo?: unknown; _meta?: Record<string, unknown> } } | null;
    if (typeof m?.method !== "string") continue;
    const connecting = m.method === "initialize" || m.method === "server/discover";
    const info = (m.method === "initialize" ? m.params?.clientInfo : m.params?._meta?.[CLIENT_INFO]) as { name?: unknown; version?: unknown } | undefined;
    if (!info && !connecting) continue;
    return { name: typeof info?.name === "string" ? info.name : "unknown", version: typeof info?.version === "string" ? info.version : "", connecting };
  }
  return undefined;
}
