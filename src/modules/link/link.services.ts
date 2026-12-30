import { redis } from "../../lib/redis";
import { db } from "../../prisma/db";
import { linkCacheKeys } from "./link.cahce";
import { Link } from "./link.types";



export const getLink = async (id: number) => {
  const cacheKey = linkCacheKeys.link(id);

  try {
    const cachedData = await redis.get(cacheKey);

    if (cachedData) {
   
      const link: Link = JSON.parse(cachedData);
      return link.longUrl;
    }
    
  } catch (err) {
    console.error("Redis get failed, falling back to database:", err);
  }

  const link = await db.orm.public.Link.where({ id }).first();

  if (!link?.longUrl) {
    return undefined;
  }

  try {
    await redis.set(cacheKey, JSON.stringify(link), { EX: 300 });
  } catch (err) {
    console.error("Redis set failed:", err);
  }

  return link.longUrl;
};

export const createLink = async (longUrl: string) => {
  const link = await db.orm.public.Link.create({
    longUrl,
  });

  try {
    const cacheKey = linkCacheKeys.link(link.id);
    await redis.set(cacheKey, JSON.stringify(link), { EX: 300 });
  } catch (err) {
    console.error("Redis set failed:", err);
  }

  return link.id;
};
