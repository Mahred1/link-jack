import { redis } from "./redis";

export async function createLimit(key: string, limit: number) {
  const current = await redis.incr(key);

  if (current === 1) {
    await redis.expire(key, 60);
  }

  return current <= limit
}
