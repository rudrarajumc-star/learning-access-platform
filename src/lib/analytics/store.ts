import { promises as fs } from "fs";
import path from "path";
import { Redis } from "@upstash/redis";
import type { AnalyticsEvent } from "./types";

const REDIS_KEY = "lai:analytics:events";
const REDIS_CAP = 50000;

function redisUrl(): string | undefined {
  return process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
}
function redisToken(): string | undefined {
  return process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
}

const redis = redisUrl() && redisToken() ? new Redis({ url: redisUrl()!, token: redisToken()! }) : null;

const DATA_DIR = path.join(process.cwd(), ".data");
const FILE = path.join(DATA_DIR, "analytics.jsonl");

let memory: AnalyticsEvent[] = [];
let canWriteFile = true;

export async function recordEvent(event: AnalyticsEvent): Promise<void> {
  if (redis) {
    await redis.lpush(REDIS_KEY, JSON.stringify(event));
    await redis.ltrim(REDIS_KEY, 0, REDIS_CAP - 1);
    return;
  }

  memory.push(event);
  if (memory.length > 50000) memory = memory.slice(-40000);
  if (!canWriteFile) return;
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.appendFile(FILE, JSON.stringify(event) + "\n", "utf8");
  } catch {
    canWriteFile = false;
  }
}

export async function readSince(fromTs: number): Promise<AnalyticsEvent[]> {
  if (redis) {
    const raw = await redis.lrange<string | AnalyticsEvent>(REDIS_KEY, 0, REDIS_CAP - 1);
    const events: AnalyticsEvent[] = [];
    for (const item of raw) {
      try {
        const e = (typeof item === "string" ? JSON.parse(item) : item) as AnalyticsEvent;
        if (e.ts >= fromTs) events.push(e);
      } catch {}
    }
    return events;
  }

  let fromFile: AnalyticsEvent[] = [];
  try {
    const raw = await fs.readFile(FILE, "utf8");
    for (const line of raw.split("\n")) {
      if (!line) continue;
      try {
        const e = JSON.parse(line) as AnalyticsEvent;
        if (e.ts >= fromTs) fromFile.push(e);
      } catch {}
    }
  } catch {
    fromFile = [];
  }
  const seen = new Set(fromFile.map((e) => e.id));
  const inMemory = memory.filter((e) => e.ts >= fromTs && !seen.has(e.id));
  return fromFile.concat(inMemory);
}
